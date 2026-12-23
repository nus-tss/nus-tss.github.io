---
layout: page
title: "Research"
permalink: /research/index.html
---

<img src="/images/TSSlogo.jpg" width="400" height="400" alt="TSS group working with emerging waves in tech"/>

In our research group, we focus on **software testing and analysis**, **software security**, and **trustworthy systems**. More specifically, we contribute to the areas of agentic reasoning, symbolic reasoning, program repair and fuzz testing.

{% comment %} Projects are edited in _data/projects.yml (or Pages CMS). {% endcomment %}

## Current Research Projects

<table class="table table-borderless table-responsive-sm">
  <tbody>
  {%- for p in site.data.projects %}{% if p.current %}
  <tr height="90px">
    <td class="align-middle text-center col-sm-2">
      {%- assign logo = p.logo | strip %}{%- if logo != '' %}
      <a href="{{ p.url }}"><img src="{{ p.logo | relative_url }}" width="{{ p.logo_width | default: 100 }}" alt="{{ p.name | escape }} logo"/></a>
      {%- endif %}
    </td>
    <td class="align-middle col-sm-10">
      {% include project-line.html p=p %}
    </td>
  </tr>
  {%- endif %}{% endfor %}
  </tbody>
</table>

## Past Research Projects

Previously, amongst others, our team members were involved in the following projects:

<ul>
{%- for p in site.data.projects %}{% unless p.current %}
  <li>{% include project-line.html p=p %}</li>
{%- endunless %}{% endfor %}
</ul>
