---
layout: page
title: "Technologies"
permalink: /technologies/index.html

pdf: <i class="fa fa-file-pdf-o"></i>
video: <i class="fa fa-film"></i>
code: <i class="fa fa-github"></i>
doi: <i class="fa fa-link"></i>
bibtex: <i class="fa fa-paperclip"></i>
slides: <i class="fa fa-slideshare"></i>
artifact: <i class="fa fa-file-archive-o"></i>
website: <i class="fa fa-window-restore"></i>
poster: <i class="fa fa-bar-chart"></i>
news: <i class="fa fa-newspaper-o"></i>
---

<img src="/images/TSSlogo.png" width="400" height="400" alt="TSS group working with emerging waves in tech"/>

## Software Benchmarks and Productivity Tools
<br>

{% comment %} Tools are edited in _data/tools.yml (or Pages CMS). {% endcomment %}

{% for group in site.data.tools %}
<h3>{{ forloop.index }}. {{ group.category }}</h3>
<ul>
{%- for t in group.tools %}
  <li>
    <strong><a href="{{ t.url }}">{{ t.name }}</a></strong>
    {%- assign v = t.description | strip %}{%- if v != '' %}: {{ t.description | markdownify | remove: '<p>' | remove: '</p>' | strip }}{% endif %}
    {%- for paper in t.papers %}, {{ paper.venue }}{% assign pdf = paper.pdf | strip %}{% if pdf != '' %} <a href="{{ paper.pdf }}">{{ page.pdf }}</a>{% endif %}{% endfor %}
    {%- assign v = t.note | strip %}{%- if v != '' %} ({{ t.note }}){% endif %}
    {%- assign v = t.award | strip %}{%- if v != '' %} <font color="#FF0000">({{ t.award }})</font>{% endif %}
  </li>
{%- endfor %}
</ul>
{% endfor %}
