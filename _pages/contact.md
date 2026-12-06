---
layout: profiles
permalink: /contact/
title: Contact
description: ""
nav: false
nav_order: 7

profiles:
  # if you want to include more than one profile, just replicate the following block
  # and create one content file for each profile inside _pages/
  - content: contact_location.md
  - align: right
    content: about_hatice.md
  - align: left
    content: about_linan.md
  - align: right
    content: about_matthew.md
  - align: left
    content: about_xiaojun.md
---
<div style="padding: 25px; border: 1px solid #ddd; border-radius: 10px; margin-bottom: 30px;">

  <h3 style="font-weight: bold;">
    Department of Biomedical Informatics (DBMI)
  </h3>

  <p>
    University of Pittsburgh School of Medicine<br>
    3422 Forbes Ave<br>
    Pittsburgh, PA 15213
  </p>

  <div style="display: flex; flex-wrap: wrap; gap: 20px;">

    <div style="flex: 1; min-width: 250px;">
      <img src="{{ '/assets/img/building.jpg' | relative_url }}"
           style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
    </div>

    <div style="flex: 1; min-width: 250px;">
      <iframe
        src="https://maps.google.com/maps?q=3422+Forbes+Ave+Pittsburgh+PA+15213&z=15&output=embed"
        width="100%"
        height="300"
        style="border: 0; border-radius: 8px;"
        loading="lazy"
        allowfullscreen>
      </iframe>
    </div>

  </div>
</div>
