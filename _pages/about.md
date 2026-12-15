---
permalink: /
title: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<h2 id="about" class="home-section">About</h2>

I am a post-doc at Brigham and Women's Hospital, Harvard Medical School, working with Prof. [Martin Hemberg](https://hemberg-lab.github.io). I develop computational methods that combine machine learning, causal modeling and statistics to analyze high-dimensional single-cell and spatial omics data. My goal is to understand the dynamic and regulatory mechanisms underlying diseases, and how cells, particularly immune cells, respond differently to perturbations and treatments.

My current work focuses on two directions:

* **Perturbation responses.** Modeling cell-state-specific effects of external stimuli and genetic perturbations, including causality-aware generative modeling of treatment effects (scCausalVI) and efficient prediction of combinatorial perturbation responses (GAIN).
* **Spatial omics.** Discovering recurrent multicellular motifs in tissues and characterizing the molecular programs associated with them (SpatialQuery).

I received my Ph.D. in Systems Science from the Academy of Mathematics and Systems Science, Chinese Academy of Sciences, where I worked on visualization and trajectory inference for single-cell RNA-seq data (TSEE, DensityPath, D-EE) and on statistical models for biological sequences.

<h2 id="cv" class="home-section">CV</h2>

### Education

* Ph.D. in Systems Science, Academy of Mathematics and Systems Science, Chinese Academy of Sciences, 2023
* B.S. in Mathematics, School of Mathematics, Southeast University, 2018

<h2 id="publications" class="home-section">Publications</h2>

{% if site.author.googlescholar %}
<p>You can also find my articles on <a href="{{ site.author.googlescholar }}">my Google Scholar profile</a>.</p>
{% endif %}

{% include publications-list.html %}
