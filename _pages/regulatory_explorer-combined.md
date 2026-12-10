---
layout: page
title: Regulatory Explorer - Combined
permalink: /regulatory_explorer-combined/
nav: false
---
<link href="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/css/tom-select.css" rel="stylesheet">
<h2 style="text-align: left; color: var(--global-text-color); font-weight: 600; font-size: 20px;">
  L-R-Pathway-TF-Drug Correlation Heatmap for Combined Cohort
</h2>

<div class="regulatory-combined">

  <p>
    Explore spatial correlations between ligand expression,
    receptor expression, transcription factor activities,
    and pathway activities across combined glioblastoma samples.
    Interactive clustered heatmaps display Pearson correlation
    coefficients, helping identify intercellular signaling and
    regulatory interactions across tumors.
  </p>

<strong>What is this page?</strong> A combined exploration of biological relationships across both discovery and validation brain tumor samples. Select a gene, transcription factor, pathway, or drug to identify shared and distinct regulatory patterns across the two groups. This helps reveal which biological relationships are consistent across a broader collection of tumors. No science background is needed.

<h3 style="text-align: left !important; font-weight: 300 !important; font-size: 1.75rem !important; color: var(--global-text-color); margin-top: 25px !important;">Key</h3>

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Combined Cohort:</strong> the group of glioblastoma samples from both the discovery and validation cohorts, analyzed together to explore shared regulatory patterns.</li>
<li><strong>Discovery Cohort:</strong> samples used to identify initial biological patterns and relationships.</li>
<li><strong>Validation Cohort:</strong> additional samples used to evaluate whether patterns identified in the discovery cohort are consistent across other tumors.</li>
<li><strong>Ligand (L):</strong> a molecule that binds to a receptor to initiate or influence cellular signaling.</li>
<li><strong>Receptor (R):</strong> a protein that receives signals from ligands and influences cellular responses.</li>
<li><strong>TF (Transcription Factor):</strong> a protein that regulates gene expression.</li>
<li><strong>Pathway:</strong> a series of biological interactions that control specific cellular processes.</li>
<li><strong>Target Gene:</strong> a gene regulated by a biological factor or associated with the action of a drug.</li>
<li><strong>Drug:</strong> a therapeutic compound evaluated for its predicted activity within tumor tissue.</li>
<li><strong>Gene Expression:</strong> the level at which a particular gene is expressed.</li>
<li><strong>Spatial Correlation:</strong> how closely two biological features vary together across locations within tumor tissue.</li>
</ul>
</div>

<div style="height: 20px;"></div>

  <p>
    Select a gene, transcription factor, pathway, or drug below
    to explore its spatial correlations.
  </p>
<!-- Category Filters -->
<div class="category-filter-container">
<strong style="color: var(--global-text-color); font-weight: bold;">Filter by Category:</strong>
  <div class="category-filters">
    <button class="category-filter active" data-category="all">All</button>
    <button class="category-filter" data-category="tf">TF</button>
    <button class="category-filter" data-category="pathway">Pathway</button>
    <button class="category-filter" data-category="drug">Drug</button>
    <button class="category-filter" data-category="gene">Gene</button>
  </div>
</div>

<style>
  .regulatory-combined .selector-section {
    margin: 30px 0;
  }

  .regulatory-combined .selector-section label,
  .regulatory-combined .selector-section label strong {
    color: var(--global-text-color) !important;
    font-weight: bold !important;
  }

  .regulatory-combined h3 {
    text-align: center;
    font-weight: bold;
    margin-bottom: 18px;
  }

  /* Dropdown box: applies to TF, Pathway, Drug and Gene */
  .regulatory-combined .ts-wrapper.single {
    width: 100%;
    margin: 0 0 20px;
  }

  .regulatory-combined .ts-wrapper.single .ts-control {
    position: relative !important;
    padding: 12px 40px 12px 16px !important;
    font-size: 1.1rem !important;
    border: 1px solid #767676 !important;
    border-radius: 4px !important;
    background: #fff !important;
    color: #000 !important;
  }

  /* Chevron arrow */
  .regulatory-combined .ts-wrapper.single .ts-control::after {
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

  /* Flip up when open */
  .regulatory-combined .ts-wrapper.single.dropdown-active .ts-control::after {
    margin-top: -1px !important;
    transform: rotate(225deg) !important;
  }

  /* Open option list sits above the heatmap */
  .regulatory-combined .ts-dropdown {
    z-index: 1000;
  }

  .regulatory-combined img {
    width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }

  .regulatory-combined .plot-error {
    text-align: center;
    color: #a33;
  }

    .regulatory-combined .download-plot {
    background-color: transparent;
    color: #A722A8;
    border: 1.5px solid #A722A8;
    padding: 10px 24px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 500;
    font-family: inherit;
    transition: background-color 0.2s ease, color 0.2s ease;
    display: block;
    margin: 12px auto 20px;
  }

  .regulatory-combined .download-plot:hover {
    background-color: #A722A8;
    color: #fff;
  }

  .regulatory-combined .download-plot:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  .regulatory-combined .category-filter-container {
    margin: 20px 0;
  }

  .regulatory-combined .category-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }

  .regulatory-combined .category-filter {
    background: transparent;
    color: #555;
    border: 1px solid #C77DAB;
    padding: 9px 22px;
    border-radius: 6px;
    cursor: pointer;
  }

  .regulatory-combined .category-filter.active {
    background: #C77DAB;
    color: white;
  }

  .regulatory-combined .selector-section[hidden] {
    display: none !important;
  }
</style>

<div class="selector-section" data-category="tf">
    <h3>Transcription Factor (TF) Correlation</h3>
      <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a TF:</strong>
      </label>
    <select id="combined-tf-select">
      <option>Loading transcription factors...</option>
    </select>
    <img id="combined-tf-plot" alt="Combined TF correlation heatmap">
    <button class="download-plot" data-plot="combined-tf">Download Image </button>
    <p id="combined-tf-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


<div class="selector-section" data-category="pathway">
    <h3>Pathway Correlation</h3>
     <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Pathway:</strong>
      </label>
    <select id="combined-pathway-select">
      <option>Loading pathways...</option>
    </select>
    <img id="combined-pathway-plot" alt="Combined pathway correlation heatmap">
    <button class="download-plot" data-plot="combined-pathway">Download Image </button>
    <p id="combined-pathway-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


 <div class="selector-section" data-category="drug">
    <h3>Drug Correlation</h3>
     <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Drug:</strong>
      </label>
    <select id="combined-drug-select">
      <option>Loading drugs...</option>
    </select>
    <img id="combined-drug-plot" alt="Combined drug correlation heatmap">
    <button class="download-plot" data-plot="combined-drug">Download Image </button>
    <p id="combined-drug-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


  <div class="selector-section" data-category="gene">
    <h3>Gene Correlation</h3>
     <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Gene:</strong>
      </label>
    <select id="combined-gene-select">
      <option>Loading genes...</option>
    </select>
    <img id="combined-gene-plot" alt="Combined gene correlation heatmap">
    <button class="download-plot" data-plot="combined-gene">Download Image </button>
    <p id="combined-gene-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

</div>
<script src="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/js/tom-select.complete.min.js"></script>
<script>
(async function () {

  const DATA =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_website/main/text_files/";

  const IMG_REPO =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_data_v2/main/correlation_comb/";

  async function loadList(file) {
    const response = await fetch(DATA + file);

    if (!response.ok) {
      throw new Error("Could not load " + file);
    }

    const text = await response.text();

    return text.split(/\r?\n/)
      .map(item => item.trim())
      .filter(Boolean);
  }

  function setupSelector(selectId, items, plotId, errorId, imageUrl, displayDrug = false) {

    const selector = document.getElementById(selectId);
    const plot = document.getElementById(plotId);
    const error = document.getElementById(errorId);

    selector.innerHTML = "";

    items.forEach(item => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = displayDrug
        ? item.replace(/_/g, "|")
        : item;
      selector.appendChild(option);
    });
    const searchableSelector = new TomSelect(selector, {
  create: false,
  maxOptions: null,
  searchField: ["text"],
  placeholder: "Type to search...",
  closeAfterSelect: true,
  highlight: true
});

    function updatePlot() {
      const selected = selector.value;

      error.hidden = true;
      plot.hidden = false;
      plot.src = imageUrl(selected);
    }

    plot.onerror = function () {
      plot.hidden = true;
      error.hidden = false;
    };

    selector.addEventListener("change", updatePlot);

    updatePlot();
  }

  try {

    const [tfList, pathwayList, drugList, geneList] =
      await Promise.all([
        loadList("correlation_per_tf_names_comb.csv"),
        loadList("correlation_per_pathway_names.txt"),
        loadList("correlation_per_drug_names_comb.csv"),
        loadList("correlation_per_gene_names_comb.csv")
      ]);

    setupSelector(
      "combined-tf-select",
      tfList,
      "combined-tf-plot",
      "combined-tf-error",
      item => IMG_REPO +
        "corr_with_tf/" +
        encodeURIComponent(item) + ".png"
    );

    setupSelector(
      "combined-pathway-select",
      pathwayList,
      "combined-pathway-plot",
      "combined-pathway-error",
      item => IMG_REPO +
        "corr_with_pathway/" +
        encodeURIComponent(item) + ".png"
    );

    setupSelector(
      "combined-drug-select",
      drugList,
      "combined-drug-plot",
      "combined-drug-error",
      item => IMG_REPO +
        "corr_with_drug/" +
        encodeURIComponent(item) + ".png",
      true
    );

    setupSelector(
      "combined-gene-select",
      geneList,
      "combined-gene-plot",
      "combined-gene-error",
      item => IMG_REPO +
        "corr_with_gene/" +
        encodeURIComponent(item) + ".png"
    );

  } catch (error) {
    console.error("Could not load combined data:", error);

    document.querySelector(".regulatory-combined").insertAdjacentHTML(
      "beforeend",
      '<p class="plot-error">Unable to load the analysis options. Please refresh the page or try again later.</p>'
    );
  }

})();
  
document.querySelectorAll(".regulatory-combined .download-plot").forEach(function(button) {
  button.addEventListener("click", async function() {
    const type = button.dataset.plot;
    const select = document.getElementById(type + "-select");
    const plot = document.getElementById(type + "-plot");

    if (!plot.src || plot.hidden || !select) return;

    const originalText = button.textContent;

    try {
      button.disabled = true;
      button.textContent = "Downloading...";

      const response = await fetch(plot.src);

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = type + "_" +
        select.value.replace(/[^\w.-]+/g, "_") + ".png";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(function() {
        URL.revokeObjectURL(objectUrl);
      }, 1000);

    } catch (error) {
      alert("Unable to download heatmap. Please try again.");
      console.error(error);
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
});
    // Category Filters
  const categoryButtons = document.querySelectorAll(
    ".regulatory-combined .category-filter"
  );

  const plotSections = document.querySelectorAll(
    ".regulatory-combined .selector-section"
  );

  categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
      const category = button.dataset.category;

      plotSections.forEach(function(section) {
        const shouldHide =
          category !== "all" &&
          section.dataset.category !== category;

        section.hidden = shouldHide;

        const separator = section.nextElementSibling;
        if (separator && separator.tagName === "HR") {
          separator.hidden = shouldHide;
        }
      });

      categoryButtons.forEach(function(btn) {
        btn.classList.toggle("active", btn === button);
      });
    });
  });
</script>
