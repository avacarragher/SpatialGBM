---
layout: about
title: Home
permalink: /
subtitle: A resource for exploring spatial regulation in glioblastoma

selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
nav: true
nav_order: 1
---

Glioblastoma (GBM) presents a formidable challenge in oncology due to its aggressive nature and limited treatment options. The tumor microenvironment (TME) plays a crucial role in shaping cancer phenotypes, including proliferation, invasion, metastasis, and drug resistance. Spatial transcriptomics (ST) technologies provide a promising approach to unravel the complex interactions between tumor cells and their microenvironment. In GBM, the interplay between tumor cells and the immune microenvironment significantly influences disease outcomes.
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&display=swap');

In this study, we analyzed publicly available GBM ST datasets to map the regulatory landscape and ligand-receptor interactions within the GBM TME. We provide access to predicted transcription factor and pathway activities, as well as ligand and receptor expression across samples. Our resource holds great promise for enhancing our understanding of GBM biology, identifying novel therapeutic targets, and ultimately improving treatment strategies and patient outcomes for this devastating disease.
  html[data-theme="light"], html[data-theme="dark"] {
    --global-bg-color: #ffffff;
    --global-text-color: #000000;
    --global-theme-color: #000000;
    --global-hover-color: #1a5fb4;
    --global-divider-color: #cfcfcf;
  }
  body, .navbar, .nav-link, h1, p {
    font-family: 'Inter', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif !important;
  }
  .navbar { box-shadow: none; border-bottom: 1px solid #cfcfcf; }
  .navbar .nav-link { color: #000 !important; font-size: 0.95rem; }
  .navbar .nav-item.active .nav-link { font-weight: 700; }

  .gbm-title {
    text-align: center;
    font-weight: 800;
    font-size: 2.6rem;
    line-height: 1.2;
    max-width: 760px;
    margin: 50px auto 55px;
  }
  .gbm-text {
    text-align: center;
    font-size: 1.05rem;
    line-height: 1.75;
    max-width: 760px;
    margin: 0 auto;
  }
  .gbm-figure {
    max-width: 930px;
    margin: 40px auto;
  }
  .gbm-figure img { border-radius: 12px; width: 100%; height: auto; }
  @media (max-width: 600px) { .gbm-title { font-size: 1.8rem; } }
</style>

{% include figure.liquid path="assets/img/graphical_abstract.png" class="img-fluid rounded z-depth-1" zoomable=true caption="Graphical abstract: spatial transcriptomic profiling of GBM tumors (N = 26), computational mapping of TF, pathway and drug sensitivity activity, and multi-sample analysis." %}
<h1 class="gbm-title">Spatial Regulatory Landscape of Glioblastoma Tumor Microenvironment</h1>

<p class="gbm-text">
Glioblastoma (GBM) presents a formidable challenge in oncology due to its aggressive nature and limited treatment options. The tumor microenvironment (TME) plays a crucial role in shaping cancer phenotypes, including proliferation, invasion, metastasis, and drug resistance. Spatial transcriptomics (ST) technologies provide a promising approach to unravel the complex interactions between tumor cells and their microenvironment. In GBM, the interplay between tumor cells and the immune microenvironment significantly influences disease outcomes.
</p>

<div class="gbm-figure">
{% include figure.liquid path="assets/img/GLBGV_1_Graphical_Abstract_22_Aug_2025_clipped.png" class="img-fluid" zoomable=true %}
</div>

<p class="gbm-text" style="margin-bottom:70px;">
In this study, we analyzed publicly available GBM ST datasets to map the regulatory landscape and ligand-receptor interactions within the GBM TME. We provide access to predicted transcription factor and pathway activities, as well as ligand and receptor expression across samples. Our resource holds great promise for enhancing our understanding of GBM biology, identifying novel therapeutic targets, and ultimately improving treatment strategies and patient outcomes for this devastating disease.
</p>
