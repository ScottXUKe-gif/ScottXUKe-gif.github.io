---
layout: profile
permalink: /publications/
title: Publications
nav: true
nav_order: 3
description: Papers and preprints by Ke Xu on machine learning, computational biology and medical imaging.
---
<h1>Publications</h1>
<div class="filters">
  <input type="search" aria-label="Filter publications" placeholder="Search titles, authors or venues" id="filter">
  <select aria-label="Research direction" id="direction">
    <option value="">All research directions</option>
    {% for field in site.data.research %}<option value="{{ field.id }}">{{ field.name }}</option>{% endfor %}
  </select>
</div>
<div id="papers">{% bibliography %}</div>
<p id="empty" hidden>No matching publications.</p>
<script>
  const search = document.querySelector('#filter');
  const direction = document.querySelector('#direction');
  function filterPapers() {
    const query = search.value.trim().toLowerCase();
    let found = false;
    for (const group of document.querySelectorAll('#papers ol')) {
      for (const paper of group.children) {
        const topic = paper.querySelector('article').dataset.topic;
        paper.hidden = (direction.value && direction.value !== topic) || !paper.textContent.toLowerCase().includes(query);
      }
      group.hidden = !group.querySelector('li:not([hidden])');
      if (group.previousElementSibling?.matches('h2,h3')) group.previousElementSibling.hidden = group.hidden;
      found ||= !group.hidden;
    }
    document.querySelector('#empty').hidden = found;
  }
  search.oninput = direction.onchange = filterPapers;
  window.addEventListener('pageshow', filterPapers);
</script>
