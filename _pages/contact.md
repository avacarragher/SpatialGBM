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
    image: hatice.jpg
    content: about_hatice.md
    image_circular: false # crops the image to make it circular
  - align: left
   # image: prof_pic.jpg
    content: about_linan.md
   # image_circular: false # crops the image to make it circular
  - align: right
   # image: prof_pic.jpg
    content: about_matthew.md
   # image_circular: false # crops the image to make it circular
  - align: left
  #  image: prof_pic.jpg
    content: about_xiaojun.md
  #  image_circular: false # crops the image to make it circular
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
