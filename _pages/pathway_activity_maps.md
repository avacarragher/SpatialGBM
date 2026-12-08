---
layout: page
title: Pathway Activity Maps
permalink: /pathway_activity_maps/
nav: false
---

View spatially inferred pathway activities across glioblastoma samples using the SPAN framework. Explore how major signaling and metabolic pathways, such as hypoxia, proliferation, and immune signaling, are distributed within the tumor microenvironment. Comparative violin plots let you explore pathway variation across metaprograms. Use the search box and sample selector to navigate.

**What is this page?** A set of maps showing where a chosen biological pathway is active inside a tumor slice, for researchers, clinicians, students and anyone curious. A pathway is a chain of molecular steps that cells use to grow, respond to signals or communicate. Type a pathway name in the search box, choose a sample, and see which parts of the tissue are using it. The violin plots compare its activity across the different cell states. No science background is needed.

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "pathway";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
