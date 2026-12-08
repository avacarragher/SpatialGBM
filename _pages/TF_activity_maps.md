---
layout: page
title: TF Activity Maps
permalink: /TF_activity_maps/
nav: false
---

Visualize spatially inferred transcription factor activities across glioblastoma samples using the STAN framework. Examine how TF activities distribute across the tissue architecture, overlaid on histology images. Comparative violin plots display TF activity across transcriptional metaprograms, revealing how regulation differs between malignant and non-malignant states. Use the search box to enter TF names and the sample selector to browse different patient tumors.

**What is this page?** A set of maps showing where a chosen transcription factor (TF) is active inside a tumor slice, for researchers, clinicians, students and anyone curious. TFs are proteins that act like switches or dials, turning other genes up or down. Type a TF name in the search box, choose a sample, and see which parts of the tissue it is working in. The violin plots compare its activity across the different cell states. No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>TF (transcription factor):</strong> a protein that acts like a switch or dial, turning other genes up or down.</li>
<li><strong>TF activity:</strong> how strongly a TF is working at a given place on the tissue. It is estimated from the genes it controls.</li>
<li><strong>Color:</strong> brighter means more active, darker means less active.</li>
<li><strong>Metaprogram:</strong> a set of genes that switch on together to carry out a particular job in the cell.</li>
<li><strong>Violin plot:</strong> a shape showing how a TF's activity is spread out within each metaprogram. A wider part means more spots have that level of activity.</li>
<li><strong>Sample:</strong> the patient tumor slice being shown.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "tf";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
