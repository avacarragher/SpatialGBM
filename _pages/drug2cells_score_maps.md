---
layout: page
title: Drug2Cell Score Maps
permalink: /drug2cell_score_maps/
nav: false
---

Integrate spatial transcriptomic data with Drug2Cell predictions to map drug sensitivity scores across glioblastoma samples. Identify tumor regions that may respond to specific drugs based on local transcription factor and pathway activity profiles. Compare drug scores across metaprograms to uncover therapeutic targets tied to distinct tumor niches or cellular states. Use the search box to enter drug names and the sample selector to explore across different tumors.

**What is this page?** A set of maps showing which parts of a tumor slice may respond to a chosen drug, for researchers, clinicians, students and anyone curious. The scores are computational predictions based on each area's gene activity, not results from patient treatment. Type a drug name in the search box, choose a sample, and see where the predicted sensitivity is higher or lower. No science background is needed.

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "drug";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
