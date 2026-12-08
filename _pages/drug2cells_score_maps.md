---
layout: page
title: Drug2Cell Score Maps
permalink: /drug2cell_score_maps/
nav: false
---

Integrate spatial transcriptomic data with Drug2Cell predictions to map drug sensitivity scores across glioblastoma samples. Identify tumor regions that may respond to specific drugs based on local transcription factor and pathway activity profiles. Compare drug scores across metaprograms to uncover therapeutic targets tied to distinct tumor niches or cellular states. Use the search box to enter drug names and the sample selector to explore across different tumors.

**What is this page?** A set of maps showing which parts of a tumor slice may respond to a chosen drug, for researchers, clinicians, students and anyone curious. The scores are computational predictions based on each area's gene activity, not results from patient treatment. Type a drug name in the search box, choose a sample, and see where the predicted sensitivity is higher or lower. No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Drug2Cell:</strong> a computational method that predicts how likely a drug is to affect cells, based on the activity of the genes the drug targets.</li>
<li><strong>Drug score:</strong> the predicted sensitivity to a drug at a given place on the tissue. Higher means the drug is predicted to act more strongly there. These are predictions, not treatment results.</li>
<li><strong>Color:</strong> brighter means a higher predicted score, darker means a lower one.</li>
<li><strong>Metaprogram:</strong> a set of genes that switch on together to carry out a particular job in the cell.</li>
<li><strong>Violin plot:</strong> a shape showing how a drug's score is spread out within each metaprogram. A wider part means more of the tissue has that score.</li>
<li><strong>Sample:</strong> the patient tumor slice being shown.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "drug";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
