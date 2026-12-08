---
layout: page
title: Pathway Activity Maps
permalink: /pathway_activity_maps/
nav: false
---

View spatially inferred pathway activities across glioblastoma samples using the SPAN framework. Explore how major signaling and metabolic pathways, such as hypoxia, proliferation, and immune signaling, are distributed within the tumor microenvironment. Comparative violin plots let you explore pathway variation across metaprograms. Use the search box and sample selector to navigate.

**What is this page?** A set of maps showing where a chosen biological pathway is active inside a tumor slice, for researchers, clinicians, students and anyone curious. A pathway is a chain of molecular steps that cells use to grow, respond to signals or communicate. Type a pathway name in the search box, choose a sample, and see which parts of the tissue are using it. The violin plots compare its activity across the different cell states. No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Pathway:</strong> a chain of molecular steps that cells use to grow, respond to signals or communicate. Examples include hypoxia (low oxygen response) and proliferation (cell growth).</li>
<li><strong>Pathway activity:</strong> how strongly a pathway is working at a given place on the tissue. It is estimated from the genes involved in that pathway.</li>
<li><strong>Color:</strong> brighter means more active, darker means less active.</li>
<li><strong>Metaprogram:</strong> a set of genes that switch on together to carry out a particular job in the cell.</li>
<li><strong>Violin plot:</strong> a shape showing how a pathway's activity is spread out within each metaprogram. A wider part means more of the tissue has that level of activity.</li>
<li><strong>Sample:</strong> the patient tumor slice being shown.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "pathway";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
