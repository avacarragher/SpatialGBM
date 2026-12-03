---
layout: page
permalink: /dataset_explorer/
title: Dataset Explorer
nav: true
nav_order: 1
---
Explore samples by searching for specific entries. For individual samples, you will find clinical information, H&E stained images, metaprogram annotations, spatial mRNA expression, transcription factor (TF) and pathway activity visualizations as well as TF-pathway-ligand-receptor correlation heatmaps. For multiple samples, we offer comparative analysis for TF/pathway metaprogram associations and single gene expression correlations with TF and pathway activity across the samples.

**What is this page?** A list of the brain tumor samples in this study, for researchers, clinicians, students and anyone curious. Click **Analysis** next to a sample to see its patient details, microscope images, and maps of gene activity. No science background is needed.

### Samples
<input id="q" type="search" placeholder="Filter samples (e.g. female temporal)" style="margin:0 0 10px;width:100%;max-width:360px;">
<div style="border:1px solid var(--global-divider-color,#ddd);border-radius:10px;overflow-x:auto;">
<table id="samples" cellpadding="10" style="border-collapse:collapse;width:100%;margin:0;font-size:0.9rem;color:var(--global-text-color,#222);">
<thead>
<tr style="background:#eeeeee;color:#222;cursor:pointer;"><th align="left">Sample</th><th align="left">Description</th><th align="left">Region</th><th align="left">IDH status</th><th align="left">Grade</th><th align="left">MGMT status</th><th align="left">Location</th><th align="left">Sex</th><th align="left">Age</th><th align="left">Category</th></tr>
</thead>
<tbody>
<tr><td style="white-space:nowrap;"><strong>UKF243</strong></td><td>55-year-old female, frontal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>frontal</td><td>Female</td><td>55</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF248</strong></td><td>44-year-old male, frontal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>frontal</td><td>Male</td><td>44</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF251</strong></td><td>61-year-old male, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Male</td><td>61</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF255</strong></td><td>81-year-old female, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Female</td><td>81</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF259</strong></td><td>75-year-old female, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Female</td><td>75</td><td>Discovery</td></tr>
</tbody>
</table>
</div>
<script>
(function () {
  var tbody = document.querySelector('#samples tbody');
  var dir = 1;
  document.getElementById('q').addEventListener('input', function (e) {
    var q = e.target.value.toLowerCase();
    Array.from(tbody.rows).forEach(function (r) {
      r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
  document.querySelectorAll('#samples th').forEach(function (th, i) {
    th.addEventListener('click', function () {
      dir = -dir;
      Array.from(tbody.rows).sort(function (a, b) {
        var x = a.cells[i].textContent.trim(), y = b.cells[i].textContent.trim();
        return dir * (isNaN(x - y) ? x.localeCompare(y) : x - y);
      }).forEach(function (r) { tbody.appendChild(r); });
    });
  });
})();
</script>

### Key

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Region:</strong> where the tissue was taken from.</li>
<li><strong>IDH status:</strong> whether the gene IDH (isocitrate dehydrogenase) is mutated. "WT" means wild type, so no mutation.</li>
<li><strong>Grade:</strong> how aggressive the tumor looks. Higher means more aggressive.</li>
<li><strong>MGMT status:</strong> whether the gene MGMT (O6-methylguanine-DNA methyltransferase) is switched off. It affects how well some treatments work.</li>
<li><strong>Location:</strong> the brain lobe where the tumor was found.</li>
<li><strong>Category:</strong> the study group the sample belongs to.</li>
<li><strong>—</strong> (dash): the information was not recorded.</li>
</ul>
</div>

<div style="height: 80px;"></div>
