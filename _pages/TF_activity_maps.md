---
layout: page
title: TF Activity Maps
permalink: /TF_activity_maps/
nav: false
---

> Visualize spatially inferred transcription factor activities across glioblastoma samples using the STAN framework. Examine how TF activities distribute across the tissue architecture, overlaid on histology images. Comparative violin plots display TF activity across transcriptional metaprograms, revealing how regulation differs between malignant and non-malignant states. Use the search box to enter TF names and the sample selector to browse different patient tumors.

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "tf";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>