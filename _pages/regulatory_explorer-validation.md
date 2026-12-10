---
layout: page
title: Regulatory Explorer - Validation
permalink: /regulatory_explorer-validation/
nav: false
---
<link href="https://cdn.jsdelivr.net/npm/tom-select@2.4.3/dist/css/tom-select.css" rel="stylesheet">
<h2 style="text-align: left; color: var(--global-text-color); font-weight: 600; font-size: 20px;">
  L-R-Pathway-TF-Drug Correlation Heatmap for Validation Cohort
</h2>

<div class="regulatory-validation">

  <p>
    Explore spatial correlations between ligand expression,
    receptor expression, transcription factor activities,
    and pathway activities across validation glioblastoma samples.
    Interactive clustered heatmaps display Pearson correlation
    coefficients, helping identify intercellular signaling and
    regulatory interactions across tumors.
  </p>

<strong>What is this page?</strong> An interactive tool for exploring whether biological patterns identified in the discovery samples are also observed in a separate group of brain tumor samples. Select a gene, transcription factor, pathway, or drug to examine these relationships and determine how consistent they are across additional tumors. No science background is needed.

<h3 style="text-align: left !important; font-weight: 300 !important; font-size: 1.75rem !important; color: var(--global-text-color); margin-top: 25px !important;">Key</h3>

<div style="background:rgba(128,128,128,0.08);border-radius:10px;padding:14px 22px;font-size:0.9rem;">
<ul style="margin:0;padding-left:1.1rem;">
<li><strong>Validation Cohort:</strong> a separate group of glioblastoma samples used to evaluate whether biological patterns identified in the discovery cohort are consistent across additional samples.</li>
<li><strong>Ligand (L):</strong> a molecule that binds to a receptor to initiate or influence cellular signaling.</li>
<li><strong>Receptor (R):</strong> a protein that receives signals from ligands and influences cellular responses.</li>
<li><strong>TF (Transcription Factor):</strong> a protein that regulates which genes are turned on or off.</li>
<li><strong>Pathway:</strong> a series of biological interactions that control specific cellular processes, such as growth, survival, and immune response.</li>
<li><strong>Target Gene:</strong> a gene associated with the activity of a regulatory factor or therapeutic compound.</li>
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
  .regulatory-validation .selector-section {
    margin: 30px 0;
  }

  .regulatory-validation .selector-section label,
  .regulatory-validation .selector-section label strong {
    color: var(--global-text-color) !important;
    font-weight: bold !important;
  }

  .regulatory-validation h3 {
    text-align: center;
    font-weight: bold;
    margin-bottom: 18px;
  }

  /* Dropdown box: applies to TF, Pathway, Drug and Gene */
  .regulatory-validation .ts-wrapper.single {
    width: 100%;
    margin: 0 0 20px;
  }

  .regulatory-validation .ts-wrapper.single .ts-control {
    position: relative !important;
    padding: 12px 40px 12px 16px !important;
    font-size: 1.1rem !important;
    border: 1px solid #767676 !important;
    border-radius: 4px !important;
    background: #fff !important;
    color: #000 !important;
  }

  /* Chevron arrow */
  .regulatory-validation .ts-wrapper.single .ts-control::after {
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
  .regulatory-validation .ts-wrapper.single.dropdown-active .ts-control::after {
    margin-top: -1px !important;
    transform: rotate(225deg) !important;
  }

   /* Open option list sits above the heatmap */
  .regulatory-validation .ts-dropdown {
    z-index: 1000;
  }

  .regulatory-validation img {
    width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }

  .regulatory-validation .plot-error {
    text-align: center;
    color: #a33;
  }

   .regulatory-validation .download-plot {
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

  .regulatory-validation .download-plot:hover {
    background-color: #A722A8;
    color: #fff;
  }

  .regulatory-validation .download-plot:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  .regulatory-validation .category-filter-container {
    margin: 20px 0;
  }

  .regulatory-validation .category-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }

  .regulatory-validation .category-filter {
    background: transparent;
    color: #555;
    border: 1px solid #C77DAB;
    padding: 9px 22px;
    border-radius: 6px;
    cursor: pointer;
  }

  .regulatory-validation .category-filter.active {
    background: #C77DAB;
    color: white;
  }

  .regulatory-validation .selector-section[hidden] {
    display: none !important;
  }
</style>

  <div class="selector-section" data-category="tf">
    <h3>Transcription Factor (TF) Correlation</h3>
      <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a TF:</strong>
      </label>
    <select id="validation-tf-select">
      <option>Loading transcription factors...</option>
    </select>
    <img id="validation-tf-plot" alt="Validation TF correlation heatmap">
    <button class="download-plot" data-plot="validation-tf">Download Image </button>
    <p id="validation-tf-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


 <div class="selector-section" data-category="pathway">
    <h3>Pathway Correlation</h3>
      <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Pathway:</strong>
      </label>
    <select id="validation-pathway-select">
      <option>Loading pathways...</option>
    </select>
    <img id="validation-pathway-plot" alt="Validation pathway correlation heatmap">
    <button class="download-plot" data-plot="validation-pathway">Download Image </button>
    <p id="validation-pathway-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


 <div class="selector-section" data-category="drug">
    <h3>Drug Correlation</h3>
      <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Drug:</strong>
      </label>
    <select id="validation-drug-select">
      <option>Loading drugs...</option>
    </select>
    <img id="validation-drug-plot" alt="Validation drug correlation heatmap">
    <button class="download-plot" data-plot="validation-drug">Download Image </button>
    <p id="validation-drug-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>


  <div class="selector-section" data-category="gene">
    <h3>Gene Correlation</h3>
      <label for="tf-select">
        <strong style="color: #C511B5 !important;">Select a Gene:</strong>
      </label>
    <select id="validation-gene-select">
      <option>Loading genes...</option>
    </select>
    <img id="validation-gene-plot" alt="Validation gene correlation heatmap">
    <button class="download-plot" data-plot="validation-gene">Download Image </button>
    <p id="validation-gene-error" class="plot-error" hidden>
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
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_data_v2/main/correlation_ren/";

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
        loadList("correlation_per_tf_names_ren.csv"),
        loadList("correlation_per_pathway_names.txt"),
        loadList("correlation_per_drug_names_ren.csv"),
        loadList("correlation_per_gene_names_ren.csv")
      ]);

    setupSelector(
      "validation-tf-select",
      tfList,
      "validation-tf-plot",
      "validation-tf-error",
      item => IMG_REPO +
        "corr_with_tf/" +
        encodeURIComponent(item) + ".png"
    );

    setupSelector(
      "validation-pathway-select",
      pathwayList,
      "validation-pathway-plot",
      "validation-pathway-error",
      item => IMG_REPO +
        "corr_with_pathway/" +
        encodeURIComponent(item) + ".png"
    );

    setupSelector(
      "validation-drug-select",
      drugList,
      "validation-drug-plot",
      "validation-drug-error",
      item => IMG_REPO +
        "corr_with_drug/" +
        encodeURIComponent(item) + ".png",
      true
    );

    setupSelector(
      "validation-gene-select",
      geneList,
      "validation-gene-plot",
      "validation-gene-error",
      item => IMG_REPO +
        "corr_with_gene/" +
        encodeURIComponent(item) + ".png"
    );

  } catch (error) {
    console.error("Could not load validation data:", error);

    document.querySelector(".regulatory-validation").insertAdjacentHTML(
      "beforeend",
      '<p class="plot-error">Unable to load the analysis options. Please refresh the page or try again later.</p>'
    );
  }

})();
    document.querySelectorAll(".regulatory-validation .download-plot").forEach(function(button) {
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
    ".regulatory-validation .category-filter"
  );

  const plotSections = document.querySelectorAll(
    ".regulatory-validation .selector-section"
  );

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
</script>
