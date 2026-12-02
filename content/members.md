---
title: Members & supporters
description: "The organisations behind the Open Health Stack Software Foundation — Foundation members, supporting organisations and advisory partners."
layout: members
pageStyle: members
navSection: members

# ─── Page content ──────────────────────────────────────────────────────────
# The organisations and their logos are in data/members.yaml; this file only
# holds the wording. Text fields accept Markdown.

hero:
  label: Members & supporters
  heading: The organisations behind Open Health Stack.
  lead: >-
    Foundation members, supporting organisations and advisory partners working together on shared,
    open building blocks for global digital health.

# One band per group, in this order, on alternating backgrounds. `tiers` are tier
# ids from data/members.yaml; `featured` tiers get the larger cards; `columns: 6`
# puts six logos per row on wide screens (fewer on smaller ones). A band with no
# organisations to show is hidden.
bands:
  - id: members
    label: Foundation members
    heading: Members & strategic partners.
    lead: >-
      Organisations that have joined the Foundation, or partner with it strategically, to fund and
      govern shared open infrastructure.
    tiers: [premier_strategic, general_associate]
    featured: [premier_strategic]
    link: { label: Explore membership options, url: "#membership" }
  - id: supporters
    label: Supporting organisations
    heading: Supporting the mission.
    lead: >-
      Ecosystem organisations supporting the adoption and mission of Open Health Stack. Not official
      Foundation members.
    tiers: [supporters]
    columns: 6
  - id: advisory
    label: Advisory support
    heading: With advisory support from.
    lead: Global organisations advising the Foundation's work.
    tiers: [advisory_support]

membership:
  label: Founding member window · Ahead of WHA '27 launch
  heading: Join the founding cohort.
  lead: >-
    Founding member onboarding is open ahead of our official launch at the World Health Assembly
    in May 2027 (WHA '27). 
  # The membership options as described on this page (prices and benefits).
  # (The logos above are grouped separately, by the tiers in data/members.yaml.)
  groups:
    - label: Standard tiers · Linux Foundation model
      columns: 3
      tiers:
        - name: Premier
          color: ai
          price: $100k / year
          meta: 3-year baseline (min 1 yr Board exception)
          summary: For anchor funders and strategic technology partners.
          bullets:
            - "**Board & TAC seats:** Appointed Governing Board seat (within the 8-seat cap) and voting TAC seat."
            - "**Leadership & visibility:** Working Group and committee leadership with founding-member recognition."
            - "**LF benefits:** Full Linux Foundation Silver membership perks included."
            - "**Flexible structure:** Upfront grant compatible; Governing Board (with LF concurrence) may approve a 1-year minimum term."
        - name: General
          color: core
          price: $10k–$60k / year
          meta: 6-band scale · $5k–$40k OHS-SF rate
          summary: For digital health builders, implementers, and NGOs.
          bullets:
            - "**Sliding-scale dues:** Annual fees scale across 6 consolidated headcount bands ([see schedule below](#fee-schedule))."
            - "**Non-profit & public rate:** Approved non-profits, academia, and public entities pair with **$0 LF Associate** and pay only the OHS-SF fee."
            - "**Governance voice:** Member-elected Governing Board representation (1 seat per 5 General members, **up to 2**), TAC Observer access, and Working Group Chair/Co-Chair eligibility."
            - "**Leadership & LF perks:** Annual leadership and technical access, plus Linux Foundation Silver perks for commercial members."
        - name: Associate
          color: toolkit
          price: $0 / year
          meta: Non-profit, academic, multilateral & government
          summary: No-cost participation for mission-aligned public and research institutions.
          bullets:
            - "**Eligible entities:** Approved non-profits, academic and research institutions, multilaterals, and Ministries of Health."
            - "**Community access:** Open Working Groups, monthly community calls, Discord channels, and website recognition."
            - "**Designated Board seats:** Up to 2 Board-invited voting seats (1-year term, up to 3 consecutive years; employees, officers, directors, and secretariat leads eligible)."
    - label: Additional pathways · OHS-SF
      columns: 2
      tiers:
        - name: Implementer
          color: toolkit
          price: $0 / year
          meta: Board-approved pre-revenue startups (<10 staff)
          summary: For early-stage commercial builders actively shipping on OHS.
          bullets:
            - "**Eligibility:** Strictly commercial, pre-revenue builders with **under 10 consolidated employees** (Board-approved; exempt from paid LF Silver dues while pre-revenue)."
            - "**Governance & access:** **1 elected non-voting Governing Board Observer seat**, open Working Groups, and website recognition."
            - "**Graduation path:** Annual review with graduation to General membership once revenue-generating."
        - name: Qualified Grantors & sponsorships
          color: ai
          price: Min $300k aggregate
          meta: Up to 3 years · Custom targeted sponsorships
          summary: Strategic philanthropy and ring-fenced project funding.
          bullets:
            - "**Premier parity:** Strategic grants of **at least $300,000 aggregate** (e.g., $100k/year over 3 years via LF, LF Charities, or LF Europe) grant full Premier governance parity."
            - "**Governance seats:** Appointed Governing Board seat (within the 8-seat cap), voting TAC seat, and Committee participation for up to 3 years."
            - "**Targeted Sponsorships:** Ring-fenced funding (such as AI Commons evals or regional training) is welcome without conferring an additional Board seat."
  feeSchedule:
    label: General tier · Annual fee schedule
    heading: Sliding scale by organization size.
    lead: >-
      Predictable annual dues across six consolidated headcount bands, with $0 Linux Foundation
      Associate pairing for eligible non-profit, academic, and public-sector organizations.
    columns:
      - Organization size
      - Combined total (new to LF)
      - "OHS-SF General fee (existing LF & non-profits†)"
      - LF Silver (commercial)
    rows:
      - { size: "5,000+ employees",       combined: "$60,000 / yr", ohs: "$40,000 / yr", lf: "$20,000 / yr" }
      - { size: "2,000 – 4,999 employees", combined: "$50,000 / yr", ohs: "$35,000 / yr", lf: "$15,000 / yr" }
      - { size: "1,000 – 1,999 employees", combined: "$45,000 / yr", ohs: "$30,000 / yr", lf: "$15,000 / yr" }
      - { size: "500 – 999 employees",     combined: "$35,000 / yr", ohs: "$20,000 / yr", lf: "$15,000 / yr" }
      - { size: "100 – 499 employees",     combined: "$25,000 / yr", ohs: "$15,000 / yr", lf: "$10,000 / yr" }
      - { size: "Under 100 employees",     combined: "$10,000 / yr", ohs: "$5,000 / yr",  lf: "$5,000 / yr" }
    footnotes:
      - >-
        † **Non-profit, academic, public-sector & existing LF rate:** Approved organizations eligible
        for **$0 LF Associate** membership — as well as existing Linux Foundation corporate members —
        pay only the OHS-SF General fee column ($5,000–$40,000/yr).
      - >-
        **Always open:** Contributing code, Project TSC participation, and open Working Group
        participation remain 100% free for everyone.
    benefitsLink:
      label: View Linux Foundation member benefits (PDF)
      url: "@lfMemberBenefits"
  docs:
    title: Membership Value Proposition Deck
    text: >-
      Explore our 13-slide overview covering strategic pillars, governance structure, tier
      benefits, and the sliding-scale fee schedule.
    url: /decks/membership-deck/
    button: View Deck
  # "Join now" goes to the LFX enrollment link and "Get in touch" emails the
  # membership address — both set in hugo.yaml (params.links / params.contact).
  joinButton: Join now
  contactButton: Get in touch
  optionsButton: View options
  contactNote: >-
    Questions on tier fit, Working Groups, or the Foundation Charter and participation agreement?
    Email [membership@ohs.foundation](mailto:membership@ohs.foundation).
---
