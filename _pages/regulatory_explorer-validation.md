---
layout: page
title: Regulatory Explorer - Validation
permalink: /regulatory_explorer-validation/
nav: false
---
<h2 style="text-align: left; color: black; font-weight: 600; font-size: 20px;">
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

  <p>
    Select a gene, transcription factor, pathway, or drug below
    to explore its spatial correlations.
  </p>

  <hr>

  <style>
    .regulatory-validation .selector-section {
      margin: 30px 0;
    }

    .regulatory-validation h3 {
      text-align: center;
      font-weight: bold;
      margin-bottom: 18px;
    }

    .regulatory-validation select {
      width: 100%;
      max-width: 600px;
      padding: 10px;
      margin: 0 auto 20px;
      display: block;
      border: 1px solid #ccc;
      border-radius: 6px;
      background: white;
      font-size: 15px;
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
  </style>

  <div class="selector-section">
    <h3>Transcription Factor (TF) Correlation</h3>
    <select id="validation-tf-select">
      <option>Loading transcription factors...</option>
    </select>
    <img id="validation-tf-plot" alt="Validation TF correlation heatmap">
    <p id="validation-tf-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Pathway Correlation</h3>
    <select id="validation-pathway-select">
      <option>Loading pathways...</option>
    </select>
    <img id="validation-pathway-plot" alt="Validation pathway correlation heatmap">
    <p id="validation-pathway-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Drug Correlation</h3>
    <select id="validation-drug-select">
      <option>Loading drugs...</option>
    </select>
    <img id="validation-drug-plot" alt="Validation drug correlation heatmap">
    <p id="validation-drug-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Gene Correlation</h3>
    <select id="validation-gene-select">
      <option>Loading genes...</option>
    </select>
    <img id="validation-gene-plot" alt="Validation gene correlation heatmap">
    <p id="validation-gene-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

</div>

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
</script>
