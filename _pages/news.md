---
layout: profile
title: News
permalink: /news/
nav: true
nav_order: 4
description: Research news, talks and posters from Ke Xu at Yale University.
---
{% assign years = site.news | sort: 'date' | reverse | group_by_exp: "item", "item.date | date: '%Y'" %}
<header class="news-heading">
  <h1>News</h1>
  <nav aria-label="Jump to year">
    {% for year in years %}<a href="#y{{ year.name }}">{{ year.name }}</a>{% endfor %}
  </nav>
</header>
<div class="timeline">
{% for year in years %}
  <h2 id="y{{ year.name }}">{{ year.name }}</h2>
  {% for item in year.items %}
    {% assign month = item.date | date: '%m' | plus: 0 %}
    {% assign stamp = year.name | times: 12 | plus: month %}
    {% assign gap = previous | default: stamp | minus: stamp | at_most: 6 %}
    <article class="moment" style="--interval: {{ gap | times: 20 | plus: 56 }}px">
      {% include insignia.liquid item=item %}
      <div class="event">
        <div class="dateline"><time datetime="{{ item.date | date: '%Y-%m' }}">{{ item.date | date: '%B %Y' }}</time>{% assign kind = item.presentation | default: item.kind %}{% if kind %} · {{ kind }}{% endif %}</div>
        {% if item.headline %}<h3>{{ item.headline }}</h3>{% endif %}
        {{ item.content | markdownify }}
      </div>
    </article>
    {% assign previous = stamp %}
  {% endfor %}
{% endfor %}
</div>
