---
layout: profile
permalink: /cv/
title: Curriculum Vitae
nav_label: CV
nav: true
nav_order: 5
description: Ke Xu, Yale University. Research appointments, education, honors and professional service.
---
{% assign cv = site.data.resume %}
<h1>Ke Xu</h1>
<p class="lead">{{ cv.basics.label }}</p>
<p>{{ site.contact_display }} &nbsp; / &nbsp; <a href="{{ cv.basics.url }}">kexu.org</a></p>
<p class="abstract">{{ cv.basics.summary }}</p>
<section id="work">
  <h2>Research experience</h2>
  {% for job in cv.work %}
    <article class="row cv-entry">
      <div class="cv-affiliation">
        {% if job.mark %}{% include insignia.liquid item=job %}{% endif %}
        <small>{{ job.startDate | append: '-01' | date: "%b %Y" }} – {% if job.endDate != '' %}{{ job.endDate | append: '-01' | date: "%b %Y" }}{% else %}Present{% endif %}</small>
      </div>
      <div>
        <h3>{% if job.url != '' %}<a href="{{ job.url }}">{{ job.name }}</a>{% else %}{{ job.name }}{% endif %}</h3>
        <p class="meta">{{ job.position }} · {{ job.summary }}</p>
        <ul>{% for item in job.highlights %}<li>{{ item }}</li>{% endfor %}</ul>
      </div>
    </article>
  {% endfor %}
</section>
<section id="education">
  <h2>Education</h2>
  {% for degree in cv.education %}
    <div class="row cv-entry">
      <div class="cv-affiliation">
        {% if degree.mark %}{% include insignia.liquid item=degree %}{% endif %}
        <small>{{ degree.endDate }}</small>
      </div>
      <div><h3>{{ degree.studyType }} in {{ degree.area }}</h3>{{ degree.institution }}</div>
    </div>
  {% endfor %}
</section>
<section id="presentations">
  <h2>Talks &amp; posters</h2>
  {% assign presentations = site.news | where_exp: "item", "item.presentation" | sort: "date" | reverse %}
  {% for item in presentations %}
    <article class="row">
      <span>{{ item.date | date: "%b %Y" }}</span>
      <div><h3>{{ item.title }}</h3><p class="meta">{{ item.presentation }} · {{ item.venue }}</p></div>
    </article>
  {% endfor %}
</section>
<section id="awards">
  <h2>Honors &amp; awards</h2>
  {% for award in cv.awards %}
    <div class="row"><span>{{ award.date }}</span><div><strong>{{ award.title }}</strong> · {{ award.awarder }}</div></div>
  {% endfor %}
</section>
<section id="skills">
  <h2>Skills &amp; service</h2>
  {% for skill in cv.skills %}
    <div class="row"><span>{{ skill.name }}</span><div>{{ skill.keywords | join: ', ' }}</div></div>
  {% endfor %}
  <div class="row" id="volunteer"><span>Peer review</span><div>{{ cv.volunteer | map: 'organization' | reverse | join: ', ' }}</div></div>
</section>
