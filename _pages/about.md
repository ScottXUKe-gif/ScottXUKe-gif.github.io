---
layout: profile
title: Representation Learning and Generalization
nav_label: Overview
nav: true
nav_order: 1
permalink: /
---
<section class="intro">
  <img class="plate" src="{{ '/assets/img/trajectories.webp' | relative_url }}" alt="" fetchpriority="high">
  <script defer src="{{ '/assets/js/trajectories.js' | relative_url | bust_file_cache }}"></script>
  <div class="cover">
    <p class="label">Ke Xu · PhD student in Computer Science at Yale</p>
    <h1>How models<br><em>generalize</em></h1>
    <p class="lead">I study how the geometry of learned representations shapes what models can predict. My work spans dynamical systems and language models.</p>
    <div class="links">
      <a href="#profile">About me</a>
      <a href="#research">Research</a>
      <a href="https://scholar.google.com/citations?user={{ site.scholar_userid }}">Google Scholar</a>
      {% if site.x_username %}<a href="https://x.com/{{ site.x_username }}" title="@{{ site.x_username }}" aria-label="X (Twitter): @{{ site.x_username }}">X</a>{% endif %}
    </div>
  </div>
</section>
<section class="profile-spread" id="profile">
  <figure>
    <div class="climbing-portrait">
      <img src="{{ '/assets/img/ke-xu-climbing.jpg' | relative_url | bust_file_cache }}" width="724" height="1086" alt="Ke Xu holding a climbing rope beside a rock face in autumn">
      <img src="{{ '/assets/img/ke-xu-climbing.jpg' | relative_url | bust_file_cache }}" width="724" height="1086" alt="" aria-hidden="true">
    </div>
    <figcaption><strong>Ke Xu</strong> {{ site.contact_display }}</figcaption>
  </figure>
  <div>
      <h2>Research perspective</h2>
      <p class="lead">I study what enables models to generalize beyond their training data. Across language and dynamical systems, I explore how the structure of a model and the way we train it shape what it learns.</p>
      <p>I studied mathematics and biostatistics before starting my PhD in Computer Science at Yale. My advisors are <a href="https://medicine.yale.edu/profile/mark-gerstein/">Mark Gerstein</a>, Albert L. Williams Professor of Biomedical Informatics, and <a href="https://engineering.yale.edu/academic-study/departments/computer-science/people/smita-krishnaswamy">Smita Krishnaswamy</a>, Professor of Computer Science and Genetics.</p>
      <p>In small language models, we found that token embeddings can crowd into a narrow region. In our <a href="https://proceedings.mlr.press/v306/liu26dy.html">ICML 2026 paper</a>, we introduced a loss that spreads them apart. For GPT-2, it improved the average score across ten benchmarks without adding parameters.</p>
      <p>In dynamical systems, two states can look nearly identical yet lie far apart along a trajectory. With <a href="{{ '/research/' | relative_url }}#geosinkhorn">GeoSinkhorn Flow</a>, we learn distances from a graph of observed states and use them to infer transitions between snapshots.</p>
      <p class="meta">I also contribute to two research collaborations: the NIH’s <a href="https://www.genome.gov/Funded-Programs-Projects/Developmental-Genotype-Tissue-Expression">dGTEx</a> consortium and <a href="https://www.cancergrandchallenges.org/rewire-can">REWIRE-CAN</a>, a Cancer Grand Challenges team spanning eight institutions in three countries.</p>
  </div>
</section>
<section id="research">
  <div class="section-head"><h2>Research directions</h2><a href="{{ '/research/' | relative_url }}">All projects <i class="symbol onward" aria-hidden="true"></i></a></div>
  <div class="contents">
  {% for field in site.data.research %}
    <div class="direction">
      <h3><a href="{{ '/research/' | relative_url }}#{{ field.id }}">{{ field.name }}</a></h3>
      <div><p>{{ field.question }}</p>
        <div class="project-links">{% for item in field.projects %}<a href="{{ '/research/' | relative_url }}#{{ item.id }}">{{ item.name }}</a>{% endfor %}</div>
      </div>
    </div>
  {% endfor %}
  </div>
</section>
<section>
  <div class="section-head"><h2>Selected publications</h2><a href="{{ '/publications/' | relative_url }}">All publications <i class="symbol onward" aria-hidden="true"></i></a></div>
  {% bibliography --group_by none --query @*[featuredorder=1] %}
  {% bibliography --group_by none --query @*[featuredorder=2] %}
  {% bibliography --group_by none --query @*[featuredorder=3] %}
  {% bibliography --group_by none --query @*[featuredorder=4] %}
</section>
{% include collaborations.liquid %}
