
---
layout: page
title: Regulatory Explorer - Discovery
permalink: /regulatory_explorer-discovery/
nav: false
---

<h2 style="text-align: left; color: black; font-weight: 600; font-size: 20px;">
  L-R-Pathway-TF-Drug Correlation Heatmap for Discovery Cohort
</h2>

<div class="regulatory-discovery">

  <p>
    Explore spatial correlations between ligand expression,
    receptor expression, transcription factor activities,
    and pathway activities across discovery glioblastoma samples.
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
    .regulatory-discovery .selector-section {
      margin: 30px 0;
    }

    .regulatory-discovery h3 {
      text-align: center;
      font-weight: bold;
      margin-bottom: 18px;
    }

    .regulatory-discovery select {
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

    .regulatory-discovery img {
      width: 100%;
      height: auto;
      display: block;
      margin: 0 auto;
    }

    .regulatory-discovery .plot-error {
      text-align: center;
      color: #a33;
    }

    .regulatory-discovery .download-plot {
      background-color: #C77DAB;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: background-color 0.2s ease;
      margin: 12px 0 20px;
    }

    .regulatory-discovery .download-plot:hover {
      background-color: #A9578A;
    }

    .regulatory-discovery .download-plot:disabled {
      opacity: 0.6;
      cursor: wait;
    }

    .regulatory-discovery .download-section {
      text-align: center;
    }
  </style>

  <div class="selector-section">
    <h3>Transcription Factor (TF) Correlation</h3>
    <select id="tf-select">
      <option>Loading transcription factors...</option>
    </select>
    <img id="tf-plot" alt="TF correlation heatmap">

    <div class="download-section">
      <button type="button" class="download-plot" id="tf-download" disabled>
        Download TF Image (PNG)
      </button>
    </div>

    <p id="tf-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Pathway Correlation</h3>
    <select id="pathway-select">
      <option>Loading pathways...</option>
    </select>
    <img id="pathway-plot" alt="Pathway correlation heatmap">

    <div class="download-section">
      <button type="button" class="download-plot" id="pathway-download" disabled>
        Download Pathway Image (PNG)
      </button>
    </div>

    <p id="pathway-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Drug Correlation</h3>
    <select id="drug-select">
      <option>Loading drugs...</option>
    </select>
    <img id="drug-plot" alt="Drug correlation heatmap">

    <div class="download-section">
      <button type="button" class="download-plot" id="drug-download" disabled>
        Download Drug Image (PNG)
      </button>
    </div>

    <p id="drug-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

  <hr>

  <div class="selector-section">
    <h3>Gene Correlation</h3>
    <select id="gene-select">
      <option>Loading genes...</option>
    </select>
    <img id="gene-plot" alt="Gene correlation heatmap">

    <div class="download-section">
      <button type="button" class="download-plot" id="gene-download" disabled>
        Download Gene Image (PNG)
      </button>
    </div>

    <p id="gene-error" class="plot-error" hidden>
      Heatmap unavailable for this selection.
    </p>
  </div>

</div>

<script>
(async function () {

  const DATA =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_website/main/text_files/";

  const GBM =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_data/main/";

  const GBM_V2 =
    "https://raw.githubusercontent.com/osmanbeyoglulab/gbm_data_v2/main/";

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

  function setupSelector(
    selectId,
    items,
    plotId,
    errorId,
    imageUrl,
    downloadId,
    displayDrug = false
  ) {

    const selector = document.getElementById(selectId);
    const plot = document.getElementById(plotId);
    const error = document.getElementById(errorId);
    const downloadButton = document.getElementById(downloadId);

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
      downloadButton.disabled = true;

      plot.src = imageUrl(selected);
    }

    plot.onload = function () {
      downloadButton.disabled = false;
    };

    plot.onerror = function () {
      plot.hidden = true;
      error.hidden = false;
      downloadButton.disabled = true;
    };

    selector.addEventListener("change", updatePlot);

    downloadButton.addEventListener("click", async function () {

      const originalText = downloadButton.textContent;

      try {
        downloadButton.disabled = true;
        downloadButton.textContent = "Downloading...";

        const response = await fetch(plot.src);

        if (!response.ok) {
          throw new Error("Could not retrieve image: " + response.status);
        }

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectUrl;

        const safeName = selector.value.replace(/[^\w.-]+/g, "_");

        link.download = selectId.replace("-select", "") +
          "_" + safeName + ".png";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(function () {
          URL.revokeObjectURL(objectUrl);
        }, 2000);

      } catch (downloadError) {
        console.error("Image download error:", downloadError);
        alert("Download failed: " + downloadError.message);

      } finally {
        downloadButton.disabled = false;
        downloadButton.textContent = originalText;

        if (plot.hidden) {
          downloadButton.disabled = true;
        }
      }
    });

    updatePlot();
  }

  try {

    const [tfList, pathwayList, drugList, geneList] =
      await Promise.all([
        loadList("correlation_per_tf_names_ravi.csv"),
        loadList("correlation_per_pathway_names.txt"),
        loadList("correlation_per_drug_names_ravi.csv"),
        loadList("correlation_per_gene_names.txt")
      ]);

    setupSelector(
      "tf-select",
      tfList,
      "tf-plot",
      "tf-error",
      item => GBM_V2 +
        "correlation_ravi/corr_with_tf/" +
        encodeURIComponent(item) + ".png",
      "tf-download"
    );

    setupSelector(
      "pathway-select",
      pathwayList,
      "pathway-plot",
      "pathway-error",
      item => GBM +
        "corr_with_pathway2/" +
        encodeURIComponent(item) + ".png",
      "pathway-download"
    );

    setupSelector(
      "drug-select",
      drugList,
      "drug-plot",
      "drug-error",
      item => GBM_V2 +
        "correlation_ravi/corr_with_drug/" +
        encodeURIComponent(item) + ".png",
      "drug-download",
      true
    );

    setupSelector(
      "gene-select",
      geneList,
      "gene-plot",
      "gene-error",
      item => GBM +
        "corr_with_gene2/" +
        encodeURIComponent(item) + ".png",
      "gene-download"
    );

  } catch (error) {
    console.error("Could not load discovery data:", error);

    document.querySelector(".regulatory-discovery").insertAdjacentHTML(
      "beforeend",
      '<p class="plot-error">Unable to load the analysis options. Please refresh the page or try again later.</p>'
    );
  }

})();
</script>
