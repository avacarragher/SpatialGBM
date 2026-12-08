---
layout: page
permalink: /dataset_explorer/
title: Dataset Explorer
nav: true
nav_order: 1
---
Explore samples by searching for specific entries. For individual samples, you will find clinical information, H&E stained images, metaprogram annotations, spatial mRNA expression, transcription factor (TF) and pathway activity visualizations as well as TF-pathway-ligand-receptor correlation heatmaps. For multiple samples, we offer comparative analysis for TF/pathway metaprogram associations and single gene expression correlations with TF and pathway activity across the samples.

**What is this page?** A list of the brain tumor samples in this study, for researchers, clinicians, students and anyone curious. Click **Analysis** next to a sample to see its patient details, microscope images, and maps of gene activity. No science background is needed.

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

<div style="height: 20px;"></div>

### Samples
<input id="q" type="search" placeholder="Filter samples (e.g. female)" style="margin:0 0 10px;width:100%;max-width:360px;">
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
<tr><td style="white-space:nowrap;"><strong>UKF260</strong></td><td>81-year-old male, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Male</td><td>81</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF266</strong></td><td>76-year-old female, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Female</td><td>76</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF269</strong></td><td>51-year-old male, occipital tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>occipital</td><td>Male</td><td>51</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF275</strong></td><td>80-year-old female, frontal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>frontal</td><td>Female</td><td>80</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF296</strong></td><td>34-year-old male, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Male</td><td>34</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF304</strong></td><td>81-year-old male, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Male</td><td>81</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF313</strong></td><td>57-year-old male, temporal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>temporal</td><td>Male</td><td>57</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>UKF334</strong></td><td>73-year-old female, frontal tumor</td><td>tumor</td><td>IDH WT</td><td>—</td><td>—</td><td>frontal</td><td>Female</td><td>73</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>MGH258</strong></td><td>43-year-old female, left frontal tumor</td><td>bulk</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left frontal</td><td>Female</td><td>43</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH881inf</strong></td><td>79-year-old male, right temporal tumor</td><td>inf</td><td>IDH WT</td><td>4</td><td>partially methylated</td><td>right temporal</td><td>Male</td><td>79</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH881T1</strong></td><td>80-year-old male, right temporal tumor</td><td>T1</td><td>IDH WT</td><td>4</td><td>partially methylated</td><td>right temporal</td><td>Male</td><td>80</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH8811Abulk</strong></td><td>81-year-old male, right temporal tumor</td><td>bulk</td><td>IDH WT</td><td>4</td><td>partially methylated</td><td>right temporal</td><td>Male</td><td>81</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH8811Bbulk</strong></td><td>82-year-old male, right temporal tumor</td><td>bulk</td><td>IDH WT</td><td>4</td><td>partially methylated</td><td>right temporal</td><td>Male</td><td>82</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH8812bulk</strong></td><td>83-year-old male, right temporal tumor</td><td>bulk</td><td>IDH WT</td><td>4</td><td>partially methylated</td><td>right temporal</td><td>Male</td><td>83</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH916bulk</strong></td><td>62-year-old male, left temporal tumor</td><td>bulk</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left temporal</td><td>Male</td><td>62</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH916inf</strong></td><td>63-year-old male, left temporal tumor</td><td>inf</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left temporal</td><td>Male</td><td>63</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH916T1</strong></td><td>64-year-old male, left temporal tumor</td><td>T1</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left temporal</td><td>Male</td><td>64</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH1007inf</strong></td><td>50-year-old female, left occipital tumor</td><td>inf</td><td>IDH WT</td><td>4</td><td>unmethylated</td><td>left occipital</td><td>Female</td><td>50</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH1007nec</strong></td><td>51-year-old female, left occipital tumor</td><td>nec</td><td>IDH WT</td><td>4</td><td>unmethylated</td><td>left occipital</td><td>Female</td><td>51</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH1019inf</strong></td><td>67-year-old female, left temporal tumor</td><td>inf</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left temporal</td><td>Female</td><td>67</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>ZH1019T1</strong></td><td>68-year-old female, left temporal tumor</td><td>T1</td><td>IDH WT</td><td>4</td><td>methylated</td><td>left temporal</td><td>Female</td><td>68</td><td>Discovery</td></tr>
<tr><td style="white-space:nowrap;"><strong>Ren_GBM2</strong></td><td>Age 40, corpus callosum tumor</td><td>—</td><td>IDH WT</td><td>4</td><td>methylated</td><td>Corpus callosum</td><td>—</td><td>40</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>Ren_GBM3</strong></td><td>Age 40, left thalamus tumor</td><td>—</td><td>IDH WT</td><td>4</td><td>methylated</td><td>Left thalamus</td><td>—</td><td>40</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>Ren_GBM51</strong></td><td>Age 40, right temporal tumor</td><td>—</td><td>IDH WT</td><td>4</td><td>methylated</td><td>Right temporal</td><td>—</td><td>40</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU16B</strong></td><td>80-85-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>unmethylated</td><td>—</td><td>Female</td><td>80-85</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU18A</strong></td><td>40-45-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Male</td><td>40-45</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU18Afrozen</strong></td><td>40-45-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Male</td><td>40-45</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU18B</strong></td><td>40-45-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Male</td><td>40-45</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU21Afrozen</strong></td><td>60-65-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>60-65</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU21B</strong></td><td>60-65-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>60-65</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU21Dfrozen</strong></td><td>60-65-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>60-65</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU24A</strong></td><td>70-75-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>unmethylated</td><td>—</td><td>Female</td><td>70-75</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU24B</strong></td><td>70-75-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>unmethylated</td><td>—</td><td>Female</td><td>70-75</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU25A</strong></td><td>55-60-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Male</td><td>55-60</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU25B</strong></td><td>55-60-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Male</td><td>55-60</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU27A</strong></td><td>45-50-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>45-50</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU27B</strong></td><td>45-50-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>45-50</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU43A</strong></td><td>55-60-year-old male</td><td>—</td><td>IDH WT</td><td>—</td><td>unmethylated</td><td>—</td><td>Male</td><td>55-60</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU51A</strong></td><td>65-70-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>65-70</td><td>Validation</td></tr>
<tr><td style="white-space:nowrap;"><strong>SNU51B</strong></td><td>65-70-year-old female</td><td>—</td><td>IDH WT</td><td>—</td><td>methylated</td><td>—</td><td>Female</td><td>65-70</td><td>Validation</td></tr>
</tbody>
</table>
</div>
<script>
(function () {
  var tbody = document.querySelector('#samples tbody');
  var dir = 1;
  var base = "{{ '/sample_explorer/' | relative_url }}";
  /*
  Array.from(tbody.rows).forEach(function (r) {
    var strong = r.cells[0].querySelector('strong');
    var name = strong.textContent.trim();
    var a = document.createElement('a');
    a.href = base + '?sample=' + encodeURIComponent(name);
    a.textContent = name;
    strong.textContent = '';
    strong.appendChild(a);
  });
  */
  document.getElementById('q').addEventListener('input', function (e) {
    var q = e.target.value.trim().toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('(^|[^a-z0-9])' + q);
    Array.from(tbody.rows).forEach(function (r) {
      var text = Array.from(r.cells).map(function (c) { return c.textContent; }).join(' ').toLowerCase();
      r.style.display = re.test(text) ? '' : 'none';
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


