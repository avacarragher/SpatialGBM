---
layout: page
title: Sample Explorer
permalink: /sample_explorer/
nav: false
---

Visualize sample H&E stain images and examine their associated metadata.

**What is this page?** A closer look at one brain tumor sample at a time, for researchers, clinicians, students and anyone curious. Pick a sample to see its patient details, a microscope image of the stained tissue (the H&E image), and a map showing which areas of the tissue are doing which jobs (the metaprograms). No science background is needed.

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "explorer";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
