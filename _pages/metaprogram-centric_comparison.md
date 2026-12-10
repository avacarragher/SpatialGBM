---
layout: page
title: Metaprogram-Centric Comparison
permalink: /metaprogram-centric_comparison/
nav: false
---
<link href="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/css/tom-select.css" rel="stylesheet">
<div class="mp-comparison">
  <p>
    Compare how regulatory features linked to transcriptional
    metaprograms vary across multiple discovery glioblastoma samples.
  </p>

  <ul>
    <li><strong>TF:</strong> Examine transcription factors associated
    with each metaprogram to identify consistent or differential
    activity across tumors.</li>

    <li><strong>Pathway:</strong> Explore pathway activation linked
    to specific metaprograms, uncovering shared or distinct
    signaling programs.</li>

    <li><strong>Drug:</strong> Assess predicted drug response
    signatures tied to different metaprograms, highlighting
    potential therapeutic vulnerabilities.</li>
  </ul>

<strong>What is this page?</strong> A comparison of biological patterns across multiple brain tumor samples. Select a metaprogram to explore which transcription factors, biological pathways, and predicted drug sensitivities are associated with different cellular states. This helps identify similarities and differences in how cells behave across tumors. No science background is needed.


<h3 style="margin-top: 25px;">Key</h3>

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Metaprogram:</strong> a recurring pattern of gene expression that represents a particular cellular state or biological function.</li>
<li><strong>TF (Transcription Factor):</strong> a protein that regulates which genes are turned on or off.</li>
<li><strong>Pathway:</strong> a series of biological interactions that control specific cellular processes, such as growth, survival, and immune response.</li>
<li><strong>Drug:</strong> a therapeutic compound with predicted activity against cells associated with a particular metaprogram.</li>
<li><strong>Malignant:</strong> cancerous cells within the tumor.</li>
<li><strong>Non-malignant:</strong> non-cancerous cells within the tumor microenvironment, such as immune cells.</li>
<li><strong>Discovery Samples:</strong> tumor samples used to identify initial biological patterns and relationships.</li>
<li><strong>Regulatory Activity:</strong> the estimated level of activity of a transcription factor or biological pathway.</li>
<li><strong>Drug Sensitivity:</strong> the predicted responsiveness of cells to a particular drug, rather than a clinically confirmed treatment response.</li>
</ul>
</div>

<div style="height: 20px;"></div>

  <p>
    Use the selector below to explore regulatory patterns and
    drug sensitivities associated with malignant and
    non-malignant programs.
  </p>


<label for="metaprogram-select" style="color: #C511B5 !important; font-weight: bold;">
  <strong>Select a Metaprogram:</strong>
</label>
</label>

  <select id="metaprogram-select">
    <option value="AC">AC</option>
    <option value="Chromatin.Reg">Chromatin Reg</option>
    <option value="Inflammatory.Mac">Inflammatory Mac</option>
    <option value="Mac">Mac</option>
    <option value="MES">MES</option>
    <option value="MES.Ast">MES Ast</option>
    <option value="MES.Hyp">MES Hyp</option>
    <option value="Vasc">Vasc</option>
    <option value="Neuron">Neuron</option>
    <option value="NPC">NPC</option>
    <option value="Oligo">Oligo</option>
    <option value="OPC">OPC</option>
    <option value="Prolif.Metab">Prolif Metab</option>
    <option value="Reactive.Ast">Reactive Ast</option>
  </select>
  
<!-- Category Filters -->
<div class="category-filter-container">

<strong style="color: var(--global-text-color); font-weight: bold;">Filter by Category:</strong>

  <div class="category-filters">
    <button class="category-filter active" data-category="all">All</button>
    <button class="category-filter" data-category="tf">TF</button>
    <button class="category-filter" data-category="pathway">Pathway</button>
    <button class="category-filter" data-category="drug">Drug</button>
  </div>

</div>

<div class="plot-section" data-category="tf">
<h3 style="text-align: center; font-weight: bold;">
  Top TFs Across Samples
</h3>

<img id="tf-plot" alt="Top transcription factors across samples"
     style="width:100%; height:auto;">
     <div style="text-align: center; margin: 12px 0 30px;">
  <button class="download-plot" data-plot="tf">
    Download Image
  </button>
</div>
</div>

<div class="plot-section" data-category="pathway">
<h3 style="text-align: center; font-weight: bold;">
  Top Pathways Across Samples
</h3>

<img id="pathway-plot" alt="Top pathways across samples"
     style="width:100%; height:auto;">
     <div style="text-align: center; margin: 12px 0 30px;">
  <button class="download-plot" data-plot="pathway">
    Download Image 
  </button>
</div>
</div>

<div class="plot-section" data-category="drug">
<h3 style="text-align: center; font-weight: bold;">
  Top Drugs Across Samples
</h3>
<img id="drug-plot" alt="Top drugs across samples"
     style="width:100%; height:auto;">
     <div style="text-align: center; margin: 12px 0 30px;">
  <button class="download-plot" data-plot="drug">
     Download Image 
  </button>
</div>
</div>
</div>
<style>
.download-plot {
  background-color: transparent;
  color: #C511B5;
  border: 1.5px solid #A722A8;
  padding: 10px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  font-family: inherit;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.download-plot:hover {
  background-color: #A722A8;
  color: #fff;
}

.download-plot:disabled {
  opacity: 0.6;
  cursor: wait;
}
  .category-filter-container {
  margin: 20px 0;
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}

.category-filter {
  background: transparent;
  color: #555;
  border: 1px solid #C77DAB;
  padding: 9px 22px;
  border-radius: 6px;
  cursor: pointer;
}

.category-filter.active {
  background: #C77DAB;
  color: white;
}

.plot-section[hidden] {
  display: none !important;
}

.ts-wrapper.single .ts-control {
  position: relative !important;
  padding-right: 40px !important;
}

/* Chevron arrow for the Tom Select dropdown */
.ts-wrapper.single .ts-control::after {
  content: "" !important;
  display: block !important;
  position: absolute !important;
  top: 50% !important;
  right: 16px !important;
  left: auto !important;
  width: 7px !important;
  height: 7px !important;
  margin-top: -6px !important;
  border-style: solid !important;
  border-width: 0 2px 2px 0 !important;
  border-color: #666 !important;
  transform: rotate(45deg) !important;
  pointer-events: none;
}

/* Flip it upward when the menu is open */
.ts-wrapper.single.dropdown-active .ts-control::after {
  margin-top: -1px !important;
  transform: rotate(225deg) !important;
}
</style>
<script src="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/js/tom-select.complete.min.js"></script>
<script>
(function () {
  const base =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_data_v2/main/";

  const selector = document.getElementById("metaprogram-select");
  const searchableSelector = new TomSelect(selector, {
  create: false,
  maxOptions: null,
  searchField: ["text"],
  placeholder: "Type to search metaprograms...",
  closeAfterSelect: true,
  highlight: true
});

  function updatePlots() {
    const mp = encodeURIComponent(selector.value);

    document.getElementById("tf-plot").src =
      base + "across_sample_top_transcriptions_per_metaprogram/" + mp + ".png";

    document.getElementById("pathway-plot").src =
      base + "across_sample_top_pathways_per_metaprogram/" + mp + ".png";

    document.getElementById("drug-plot").src =
      base + "across_sample_top_drugs_per_metaprogram/" + mp + ".png";
  }
const plots = {
  tf: "across_sample_top_transcriptions_per_metaprogram",
  pathway: "across_sample_top_pathways_per_metaprogram",
  drug: "across_sample_top_drugs_per_metaprogram"
};


async function downloadImage(type) {
  const button = document.querySelector(
    '.download-plot[data-plot="' + type + '"]'
  );

  const originalText = button.textContent;

  const folders = {
    tf: "across_sample_top_transcriptions_per_metaprogram",
    pathway: "across_sample_top_pathways_per_metaprogram",
    drug: "across_sample_top_drugs_per_metaprogram"
  };

  try {
    button.disabled = true;
    button.textContent = "Downloading...";

    const mp = selector.value;
    const imageUrl = base + folders[type] + "/" +
      encodeURIComponent(mp) + ".png";

    const response = await fetch(imageUrl);

    if (!response.ok) {
      throw new Error("Could not retrieve image: " + response.status);
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = type + "_" + mp + ".png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(function() {
      URL.revokeObjectURL(objectUrl);
    }, 2000);

  } catch (error) {
    console.error("Image download error:", error);
    alert("Download failed: " + error.message);

  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

document.querySelectorAll(".download-plot").forEach(function(button) {
  button.addEventListener("click", function() {
    downloadImage(button.dataset.plot);
  });
});
  
  selector.addEventListener("change", updatePlots);
  updatePlots();
// Category filters

const categoryButtons = document.querySelectorAll(".category-filter");
const plotSections = document.querySelectorAll(".plot-section");

categoryButtons.forEach(function(button) {
  button.addEventListener("click", function() {

    const category = button.dataset.category;

    plotSections.forEach(function(section) {
      section.hidden =
        category !== "all" &&
        section.dataset.category !== category;
    });

    categoryButtons.forEach(function(btn) {
      btn.classList.toggle("active", btn === button);
    });

  });
});
  })();
</script>
