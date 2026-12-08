---
layout: page
title: Sample Explorer
permalink: /sample_explorer/
nav: false
---

Visualize sample H&E stain images and examine their associated metadata.

**What is this page?** A closer look at one brain tumor sample at a time, for researchers, clinicians, students and anyone curious. Pick a sample to see its patient details, a microscope image of the stained tissue (the H&E image), and a map showing which areas of the tissue are doing which jobs (the metaprograms). No science background is needed.

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Sample:</strong> the name of the tissue sample being shown.</li>
<li><strong>Region:</strong> where the tissue was taken from. For example, "bulk" is the main tumor mass, "inf" is the infiltrating edge where the tumor spreads into healthy brain, "nec" is dead (necrotic) tissue, and "T1" is an area picked from the MRI scan.</li>
<li><strong>IDH status:</strong> whether the gene IDH (isocitrate dehydrogenase) is mutated. "WT" means wild type, so no mutation.</li>
<li><strong>Grade:</strong> how aggressive the tumor looks. Higher means more aggressive.</li>
<li><strong>MGMT status:</strong> whether the gene MGMT (O6-methylguanine-DNA methyltransferase) is switched off. It affects how well some treatments work.</li>
<li><strong>Location:</strong> the brain lobe where the tumor was found.</li>
<li><strong>Category:</strong> the study group the sample belongs to (Discovery or Validation).</li>
<li><strong>H&amp;E image:</strong> a microscope picture of the tissue stained with hematoxylin (purple, highlights cell nuclei) and eosin (pink, highlights the surrounding material).</li>
<li><strong>Metaprogram:</strong> a set of genes that switch on together to carry out a particular job in the cell. The map colors each area of the tissue by the job it is mainly doing.</li>
<li><strong>Spot:</strong> one small dot on the map, covering a few cells. Each spot is colored by its dominant metaprogram.</li>
<li><strong>—</strong> (dash): the information was not recorded.</li>
</ul>
</div>

<div style="height: 20px;"></div>

<div id="sgbm-app"></div>
<script>window.SGBM_JSON = "{{ '/assets/json/' | relative_url }}"; window.SGBM_PAGE = "explorer";</script>
<script src="{{ '/assets/js/individual_samples.js' | relative_url }}"></script>
