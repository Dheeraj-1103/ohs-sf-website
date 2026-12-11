// Tests for the community-events Netlify function's ICS handling.
// Run from the repo root with:  node --test
const test = require('node:test');
const assert = require('node:assert');
const { _internal: ev } = require('../netlify/functions/community-events.js');

function ics(...events) {
  return ev.unfold(['BEGIN:VCALENDAR', ...events.flatMap((e) => ['BEGIN:VEVENT', ...e, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n'));
}
function run(icsText, nowIso) {
  const now = new Date(nowIso);
  const vevents = ev.extractVEvents(icsText);
  const overridden = ev.overriddenOccurrences(vevents);
  return vevents.map((p) => ev.buildEvent(p, now, overridden)).filter(Boolean).sort((a, b) => a.start.localeCompare(b.start));
}

test('weekly series returns the next occurrence', () => {
  const out = run(ics(['UID:w1', 'SUMMARY:OHS Developers Call', 'DTSTART;TZID=Europe/London:20260105T150000', 'DTEND;TZID=Europe/London:20260105T160000', 'RRULE:FREQ=WEEKLY;BYDAY=MO']), '2026-10-07T00:00:00Z');
  assert.strictEqual(out.length, 1);
  assert.strictEqual(out[0].start, '2026-10-12T14:00:00.000Z'); // BST (UTC+1)
  assert.strictEqual(out[0].category, 'working-group');
});

test('weekly series honours DST changes', () => {
  const out = run(ics(['UID:w2', 'SUMMARY:Sprint', 'DTSTART;TZID=Europe/London:20260105T150000', 'RRULE:FREQ=WEEKLY;BYDAY=MO']), '2026-10-27T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-11-02T15:00:00.000Z'); // back on GMT
});

test('biweekly series respects INTERVAL', () => {
  const out = run(ics(['UID:b1', 'SUMMARY:Biweekly', 'DTSTART:20260105T100000Z', 'RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO']), '2026-01-06T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-01-19T10:00:00.000Z');
});

test('monthly by ordinal weekday (last Thursday) is supported', () => {
  const out = run(ics(['UID:m1', 'SUMMARY:Open Health Stack Community Call', 'DTSTART:20260129T150000Z', 'RRULE:FREQ=MONTHLY;BYDAY=-1TH']), '2026-10-01T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-10-29T15:00:00.000Z');
  assert.strictEqual(out[0].category, 'community');
});

test('monthly by nth weekday (2nd Tuesday) and by month day', () => {
  const a = run(ics(['UID:m2', 'SUMMARY:A', 'DTSTART:20260113T090000Z', 'RRULE:FREQ=MONTHLY;BYDAY=2TU']), '2026-10-01T00:00:00Z');
  assert.strictEqual(a[0].start, '2026-10-13T09:00:00.000Z');
  const b = run(ics(['UID:m3', 'SUMMARY:B', 'DTSTART:20260115T090000Z', 'RRULE:FREQ=MONTHLY']), '2026-10-16T00:00:00Z');
  assert.strictEqual(b[0].start, '2026-11-15T09:00:00.000Z');
});

test('cancelled occurrences (EXDATE) are skipped', () => {
  const out = run(ics(['UID:x1', 'SUMMARY:Call', 'DTSTART:20260105T100000Z', 'RRULE:FREQ=WEEKLY;BYDAY=MO', 'EXDATE:20261012T100000Z']), '2026-10-07T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-10-19T10:00:00.000Z');
});

test('moved occurrence (RECURRENCE-ID) replaces the series slot', () => {
  const out = run(ics(
    ['UID:r1', 'SUMMARY:Call', 'DTSTART:20260105T100000Z', 'RRULE:FREQ=WEEKLY;BYDAY=MO'],
    ['UID:r1', 'SUMMARY:Call (moved)', 'RECURRENCE-ID:20261012T100000Z', 'DTSTART:20261013T120000Z', 'DTEND:20261013T130000Z']
  ), '2026-10-07T00:00:00Z');
  assert.deepStrictEqual(out.map((e) => e.start), ['2026-10-13T12:00:00.000Z', '2026-10-19T10:00:00.000Z']);
});

test('UNTIL and COUNT end a series; cancelled and past one-offs are dropped', () => {
  const out = run(ics(
    ['UID:u1', 'SUMMARY:Ended', 'DTSTART:20260105T100000Z', 'RRULE:FREQ=WEEKLY;BYDAY=MO;UNTIL=20260301T000000Z'],
    ['UID:c1', 'SUMMARY:Counted', 'DTSTART:20260105T100000Z', 'RRULE:FREQ=WEEKLY;COUNT=3'],
    ['UID:p1', 'SUMMARY:Past', 'DTSTART:20260101T100000Z', 'DTEND:20260101T110000Z'],
    ['UID:k1', 'SUMMARY:Cancelled', 'STATUS:CANCELLED', 'DTSTART:20261201T100000Z']
  ), '2026-10-07T00:00:00Z');
  assert.strictEqual(out.length, 0);
});

test('physical LOCATION marks an in-person event; meet links are cleaned', () => {
  const out = run(ics(
    ['UID:i1', 'SUMMARY:Meetup', 'DTSTART:20261203T090000Z', 'LOCATION:Bangkok\\, Thailand'],
    ['UID:o1', 'SUMMARY:Online', 'DTSTART:20261203T090000Z', 'DESCRIPTION:Join https://www.google.com/url?q=https://meet.google.com/abc-defg-hij&sa=D']
  ), '2026-10-07T00:00:00Z');
  const byTitle = Object.fromEntries(out.map((e) => [e.title, e]));
  assert.strictEqual(byTitle.Meetup.category, 'in-person');
  assert.strictEqual(byTitle.Meetup.location, 'Bangkok, Thailand');
  assert.strictEqual(byTitle.Online.joinUrl, 'https://meet.google.com/abc-defg-hij');
});

const MEET = 'https://meet.google.com/abc-defg-hij';
const HYBRID_LINKS = {
  'Google Meet': MEET,
  Zoom: 'https://us02web.zoom.us/j/123456789?pwd=abc',
  'Microsoft Teams': 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_abc%40thread.v2/0',
  Discord: 'https://discord.gg/abcdEFG'
};
// One event at 2026-12-03 with the given LOCATION (omitted when null) and DESCRIPTION.
function eventWith(location, description) {
  const lines = ['UID:loc', 'SUMMARY:Data Pipes Working Group', 'DTSTART:20261203T090000Z'];
  if (location !== null) lines.push('LOCATION:' + location);
  if (description) lines.push('DESCRIPTION:' + description);
  return run(ics(lines), '2026-10-07T00:00:00Z')[0];
}

test('online LOCATION values (exact or prefixed, any case) are not venues', () => {
  ['Online', 'Online Meeting', 'Online (Zoom)', 'Virtual', 'Virtual Meeting', 'Remote',
    'Zoom', 'Zoom Meeting', 'Zoom meeting room', 'Microsoft Teams', 'Microsoft Teams Meeting', 'Teams',
    'Google Meet', 'Google Meet Meeting', 'GOOGLE MEET Meeting', 'Discord', 'Discord Meeting',
    '  online  ', 'ONLINE', 'zoom', 'Online Meeting - Zoom', 'Online via Microsoft Teams', 'Online Event', 'Remote Meeting',
    'Zoom Webinar', 'Google Meet - Weekly Call', 'MS Teams Meeting'].forEach((l) => {
    assert.strictEqual(ev.locationLooksPhysical(l), false, l);
  });
});

test('physical LOCATION values stay venues, even when they mention a platform later on', () => {
  ['Bangkok, Thailand', 'Bengaluru, India', 'Hyderabad, India', 'New York, USA', 'London, UK',
    'Zoom Conference Centre, Bangkok', 'Room 4, Online Learning Hub', 'Teamsters Hall, Chicago', 'Onlineshop HQ, Berlin',
    'Online Learning Centre, London', 'Online Learning Institute, London', 'Virtual Reality Lab, Bengaluru', 'Remote Research Centre, Berlin',
    'Teams Building, Hyderabad', 'Google Meet Conference Hall', 'Online-first Hub, Lisbon'].forEach((l) => {
    assert.strictEqual(ev.locationLooksPhysical(l), true, l);
  });
});

test('TBD / TBA stay in-person (unconfirmed venue, not an online call)', () => {
  ['TBD', 'TBA', 'tbd', 'tba', 'TBD - Venue', 'TBA - Location'].forEach((l) => {
    assert.strictEqual(ev.locationLooksPhysical(l), true, l);
    const e = eventWith(l);
    assert.strictEqual(e.category, 'in-person', l);
    assert.strictEqual(e.location, l, l);
  });
});

test('online LOCATION with a join link is a working group and shows no venue', () => {
  [['Online', MEET], ['Google Meet', MEET], ['Zoom Meeting', HYBRID_LINKS.Zoom], ['Microsoft Teams Meeting', HYBRID_LINKS['Microsoft Teams']], ['Online (Zoom)', HYBRID_LINKS.Zoom]].forEach(([l, link]) => {
    const e = eventWith(l, 'Join at ' + link);
    assert.strictEqual(e.category, 'working-group', l);
    assert.strictEqual(e.isOnline, true, l);
    assert.ok(e.joinUrl, l);
    assert.strictEqual(e.location, null, l);
  });
});

test('online LOCATION without a link is a working group and keeps its text for the card', () => {
  ['Online', 'Zoom', 'Google Meet', 'Microsoft Teams', 'Online (Zoom)'].forEach((l) => {
    const e = eventWith(l);
    assert.strictEqual(e.category, 'working-group', l);
    assert.strictEqual(e.isOnline, false, l);
    assert.strictEqual(e.joinUrl, null, l);
    assert.strictEqual(e.location, l, l);
  });
});

test('hybrid events (address + join link) stay in-person and keep address and link', () => {
  Object.entries(HYBRID_LINKS).forEach(([name, link]) => {
    const e = eventWith('Bengaluru\\, India', 'Join on ' + name + ': ' + link);
    assert.strictEqual(e.category, 'in-person', name);
    assert.strictEqual(e.isOnline, true, name);
    assert.strictEqual(e.location, 'Bengaluru, India', name);
    assert.ok(e.joinUrl, name);
  });
  assert.strictEqual(eventWith('Bengaluru\\, India', 'Join at ' + MEET).joinUrl, MEET);
});

test('"Community Call" titles stay community whatever the LOCATION', () => {
  ['Online', 'Bangkok\\, Thailand', 'TBD'].forEach((l) => {
    const e = run(ics(['UID:cc', 'SUMMARY:OHS Community Call', 'DTSTART:20261203T090000Z', 'LOCATION:' + l]), '2026-10-07T00:00:00Z')[0];
    assert.strictEqual(e.category, 'community', l);
  });
});

test('missing, empty and malformed LOCATION / links do not break categorisation', () => {
  [null, '', '   '].forEach((l) => {
    assert.strictEqual(ev.locationLooksPhysical(l), false, String(l));
    assert.strictEqual(eventWith(l).category, 'working-group', String(l));
  });
  assert.strictEqual(ev.locationLooksPhysical(undefined), false);
  assert.strictEqual(eventWith(null).location, null);
  const e = eventWith('Bangkok\\, Thailand', 'Join at https://meet.google.com/');
  assert.strictEqual(e.category, 'in-person');
  assert.strictEqual(e.location, 'Bangkok, Thailand');
  assert.strictEqual(eventWith('Online', 'Join at not-a-url').category, 'working-group');
});

test('monthly BYSETPOS (Outlook-style "2nd Thursday")', () => {
  const out = run(ics(['UID:s1', 'SUMMARY:Call', 'DTSTART:20260108T150000Z', 'RRULE:FREQ=MONTHLY;BYDAY=TH;BYSETPOS=2']), '2026-10-01T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-10-08T15:00:00.000Z');
  const last = run(ics(['UID:s2', 'SUMMARY:Call', 'DTSTART:20260130T150000Z', 'RRULE:FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1']), '2026-10-01T00:00:00Z');
  assert.strictEqual(last[0].start, '2026-10-30T15:00:00.000Z'); // last weekday of October
});

test('long-running series (started years ago) still resolve', () => {
  const out = run(ics(['UID:o1', 'SUMMARY:Call', 'DTSTART:20180101T100000Z', 'RRULE:FREQ=WEEKLY;BYDAY=MO']), '2026-10-07T00:00:00Z');
  assert.strictEqual(out[0].start, '2026-10-12T10:00:00.000Z');
});

test('a call in progress stays listed until it ends', () => {
  const series = ics(['UID:p1', 'SUMMARY:Call', 'DTSTART:20260105T100000Z', 'DTEND:20260105T110000Z', 'RRULE:FREQ=WEEKLY;BYDAY=MO']);
  assert.strictEqual(run(series, '2026-10-12T10:30:00Z')[0].start, '2026-10-12T10:00:00.000Z');
  assert.strictEqual(run(series, '2026-10-12T11:00:00Z')[0].start, '2026-10-19T10:00:00.000Z');
});

test('times shortly after a DST switch use the new offset', () => {
  // 05:00 New York on the day clocks go forward (02:00 → 03:00) is 09:00 UTC
  assert.strictEqual(ev.zonedTimeToUtc(2026, 2, 8, 5, 0, 0, 'America/New_York').toISOString(), '2026-03-08T09:00:00.000Z');
  assert.strictEqual(ev.zonedTimeToUtc(2026, 2, 7, 5, 0, 0, 'America/New_York').toISOString(), '2026-03-07T10:00:00.000Z');
});

test('quoted TZIDs and TZID-based EXDATE / RECURRENCE-ID work', () => {
  const out = run(ics(
    ['UID:q1', 'SUMMARY:Call', 'DTSTART;TZID="Europe/London":20260105T150000', 'RRULE:FREQ=WEEKLY;BYDAY=MO', 'EXDATE;TZID="Europe/London":20261012T150000'],
    ['UID:q1', 'SUMMARY:Call (moved)', 'RECURRENCE-ID;TZID=Europe/London:20261019T150000', 'DTSTART;TZID=Europe/London:20261020T150000']
  ), '2026-10-07T00:00:00Z');
  assert.deepStrictEqual(out.map((e) => e.start), ['2026-10-20T14:00:00.000Z', '2026-10-26T15:00:00.000Z']);
});
