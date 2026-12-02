---
title: Open Health Stack Software Foundation
# Browser-tab / search-result title for the home page
pageTitle: "Open Health Stack Foundation — Building blocks for global digital health"
pageStyle: home

# ─── Page content ──────────────────────────────────────────────────────────
# Text fields accept Markdown: **bold**, *italic*, [links](https://…).
# Pillar names, statuses and card text come from data/pillars.yaml.

# The pill above the headline. Delete this block to hide it.
# By default it points to the newest blog post, using the post's `announce`
# line, else its `shortTitle`, else its title. To announce something else
# instead (an event, a release), add both `text` and `url` here.
announcement:
  tag: New

hero:
  label: An independent software foundation
  heading: Building blocks for the future of
  headingAccent: global digital health.     # the coloured end of the headline
  lead: >-
    A neutral, community-owned home for open-source building blocks — helping developers
    everywhere create standards-based, AI-ready health solutions.
  buttons:
    - { label: Explore the projects, url: /projects.html, style: primary, icon: arrow-right-18 }
    - { label: About the foundation, url: /foundation.html, style: ghost }
  badge: Hosted by the Linux Foundation

# The diagram beside the headline. Pillar names/statuses come from data/pillars.yaml.
diagram:
  appsLabel: Built on top
  appsTitle: Apps & solutions
  appsByline: Built by developers everywhere
  connectorTop: held up by the three pillars
  connectorBottom: grounded in
  baseLabel: The base
  baseTitle: Open standards
  appTileColors:
    - oklch(0.58 0.105 222)
    - oklch(0.56 0.115 292)
    - oklch(0.56 0.094 200)
    - oklch(0.60 0.11 155)
    - oklch(0.70 0.115 75)
    - oklch(0.62 0.13 18)
  baseChips:
    - HL7® FHIR®
    - MCP
    - Skills

pillars:
  label: Three pillars
  heading: One foundation, three pillars.
  lead: >-
    Core FHIR libraries, a composable runtime, and shared AI building blocks — built in the open.
  button: Explore all projects

why:
  label: Why a foundation
  heading: Built for neutrality, sustainability and scale.
  lead: The first software foundation purpose-built for global digital health — hosted by the Linux Foundation.
  items:
    - icon: building
      title: Neutral, open governance
      text: >-
        A trusted non-profit holds the project's assets and trademark. Decisions are made
        transparently by those doing the work.
    - icon: banknote
      title: Sustainable funding
      text: Tiered memberships and grants de-risk the project — no single funder, no single point of failure.
    - icon: bulb
      title: Future proof
      text: An umbrella structure ready to house new initiatives like an AI Commons built on new open standards.
    - icon: wrench
      title: Cost-effective by design
      text: >-
        The Linux Foundation "Foundation-as-a-Service" model keeps fiscal hosting low — the majority
        of funds reach engineering and community building activities.

# Logo strip of members whose tier has showOnHome: true (data/members.yaml).
# Hidden while there are no such members.
members:
  label: Premier members & strategic partners
  heading: Backed by our premier members and strategic partners.
  link: Meet all members & supporters

cta:
  label: The ask
  heading: Help us build the future of global digital health.
  lead: >-
    We're recruiting founding members ahead of our official launch at WHA '27. Take a seat at the
    table shaping the charter, budget and direction.
  buttons:
    - { label: Become a founding member, url: /members.html#membership, style: light }
    - { label: Join the community, url: /community.html, style: on-dark }
---
