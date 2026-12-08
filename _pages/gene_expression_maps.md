---
layout: page
title: Gene Expression Maps
permalink: /gene_expression_maps/
nav: false
---

Explore the spatial patterns of individual gene expression within glioblastoma tissue sections. Visualize how any gene of interest is localized across the tumor microenvironment, highlighting expression in malignant cells, immune populations, or stromal regions. Use the search box to enter gene symbols and the sample selector to navigate different patient tumors.

**What is this page?** A set of maps showing where a chosen gene is switched on inside a tumor slice, for researchers, clinicians, students and anyone curious. Genes are the instructions cells read to do their work, and brighter spots on the map mean a gene is more active there. Type a gene name in the search box, choose a sample, and see which parts of the tissue use that gene. No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Gene:</strong> a unit of instructions that cells read to do their work. Genes have short names, like EGFR.</li>
<li><strong>Expression:</strong> how active a gene is at a given place on the tissue.</li>
<li><strong>Color:</strong> brighter means more active, darker means less active.</li>
<li><strong>Sample:</strong> the patient tumor slice being shown.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "gene";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
