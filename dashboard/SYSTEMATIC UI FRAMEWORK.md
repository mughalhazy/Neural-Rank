

RULE: each layer is frozen before next

L1 — ARCHETYPES
- dashboard
- resource_list
- detail_view
- form
- analytics
etc

OUTPUT:
- slots
- allowed components

---

L2 — BEHAVIOUR
per archetype define:
- user intent
- primary actions
- secondary actions
- states (loading, empty, error, success)
- transitions

OUTPUT:
- behaviour contract

---

L3 — MARKET OVERLAY
- domain conventions
- trust cues
- UX expectations

OUTPUT:
- constraints (NOT UI)

---

L4 — PATTERN EXTRACTION
extract:
- layout patterns
- filter patterns
- table patterns
- card patterns
- chart patterns

OUTPUT:
- reusable patterns

---

L5 — PATTERN LIBRARY
each pattern:
- name
- structure
- usage
- variants
- anti-patterns

OUTPUT:
- pattern → component blueprint

---

L6 — DESIGN LANGUAGE
- density
- hierarchy
- spacing character
- visual tone

OUTPUT:
- visual rules (no tokens yet)

---

L7 — DESIGN SYSTEM
- tokens
- spacing scale
- typography
- color system

OUTPUT:
- tokens.json (source of truth)

---

L8 — COMPONENT SYSTEM
pattern → component

OUTPUT:
- reusable components

---

L9 — ASSEMBLY
archetype + behaviour + patterns + components

OUTPUT:
- mockup-ready structure

---

RULE:
NO screen design before L9
