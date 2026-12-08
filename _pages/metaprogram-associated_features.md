---
layout: page
title: Metaprogram-Associated Features
permalink: /metaprogram-associated_features/
nav: false
---

Use the selector to explore metaprogram-related molecular features such as transcription factor and pathway activities, as well as predicted drug sensitivities across each sample.

**What is this page?** A summary of what characterizes each metaprogram in each sample, for researchers, clinicians, students and anyone curious. A metaprogram is a recurring pattern of gene activity that marks a particular type or state of tumor cell. Use the selector to see which transcription factors, pathways and predicted drug sensitivities are most linked to each one. No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Metaprogram:</strong> a recurring pattern of gene activity that marks a particular type or state of tumor cell.</li>
<li><strong>Feature:</strong> a molecular measure linked to a metaprogram, such as a transcription factor, a pathway or a drug score.</li>
<li><strong>TF (transcription factor):</strong> a protein that acts like a switch or dial, turning other genes up or down.</li>
<li><strong>Pathway:</strong> a chain of molecular steps that cells use to grow, respond to signals or communicate.</li>
<li><strong>Drug sensitivity:</strong> a predicted score for how strongly a drug may act on cells in that metaprogram. These are predictions, not treatment results.</li>
<li><strong>Associated:</strong> a feature that is consistently higher in a metaprogram than in the others.</li>
<li><strong>Sample:</strong> the patient tumor slice being shown.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "features";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
