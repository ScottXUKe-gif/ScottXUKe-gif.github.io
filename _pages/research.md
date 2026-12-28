---
layout: profile
permalink: /research/
title: Research
nav: true
nav_order: 2
description: Ke Xu’s research on representation learning, dynamical systems and generalization in language models.
---
<h1>Research</h1>
<p class="lead abstract">I study how learned representations shape generalization. In dynamical systems, I use geometry and graph structure to infer trajectories from sparse observations. In language models, I explore whether spreading token embeddings apart can improve performance without adding parameters.</p>
<div class="manifold ink-sequence">
  <img src="{{ '/assets/img/manifold.png' | relative_url }}" width="1080" height="264" style="max-width:100%;max-height:100%;object-fit:cover" alt="">
</div>
<script defer src="{{ '/assets/js/ink.js' | relative_url | bust_file_cache }}"></script>
<div class="research-spread">
<nav class="index" aria-label="Research directions">
  {% for field in site.data.research %}
    <div>
      <a href="#{{ field.id }}">{{ field.name }}</a>
      <div class="project-links">{% for item in field.projects %}<a href="#{{ item.id }}">{{ item.name }}</a>{% endfor %}</div>
    </div>
  {% endfor %}
</nav>
<div class="chapters">
{% for field in site.data.research %}
<section id="{{ field.id }}">
  <h2>{{ field.question }}</h2>
  {% for item in field.projects %}
    <article class="project" id="{{ item.id }}">
      <header>
        <h3>{{ item.name }}</h3>
        {% if item.paper %}<a href="{{ '/publications/' | relative_url }}#{{ item.paper }}">Publication <i class="symbol onward" aria-hidden="true"></i></a>{% endif %}
      </header>
      <div>
        <h4>{{ item.method }}</h4>
        <p>{{ item.problem }}</p>
        <p>{{ item.insight }}</p>
        {% if item.test %}<p>{{ item.test }}</p>{% endif %}
      </div>
    </article>
  {% endfor %}
</section>
{% endfor %}
</div>
</div>
