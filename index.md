---
layout: page
---

<img src="/images/TSSlogo.png" width="500" height="500" alt="TSS group working with emerging waves in tech"/>

We are the <b>Trustworthy and Secure Software (TSS)</b> group at the National University of Singapore led by Prof. <a href="https://abhikrc.com/">Abhik Roychoudhury</a>. In our research, we strive to enable secure and trustworthy software systems. In line with this, we focus on agentic AI and software testing / analysis, and in particular contribute to the areas of [Automated Program Repair](https://nus-apr.github.io), [Fuzzing](/fuzzing/) and trustworthy systems in general.

<br>

<b> Principal Investigator:</b> <a href="https://abhikrc.com">Abhik Roychoudhury</a>
<br>
<b>Admin Manager:</b> Smitha, smithae@nus.edu.sg
<br>
<b>Group Coordinator in charge of group meetings:</b>  <a href="https://aryaze.github.io/">Aryaz Eghbali</a>

<br>

<br>
<div class="row">
  
  <div class="col-sm">
    <img src="./images/news/RoyFamily2026.JPG" alt="Roy Family Mentoring Workshop 2026"/>
    	Roy Family Workshop on Graduate Mentoring with ASE 2026 in Munich. Organised by 
      <a href="https://cispa.de/en/research/groups/boehme">Marcel Böhme</a> & <a href="https://mengrj.github.io/">Ruijie Meng</a>. 
  </div>
  <div class="col-sm">
    <img src="/images/team/tss.jpg" alt="Group Photo in Aug 2024"/>
    	Inaugural NUS Outstanding Graduate Mentor Award in 2024.
  </div>
</div>
<div class="row">
<div class="col-sm">
    <img src="/images/team/P4.jpg" alt="Recently graduated students in 2026"/>
    	Dinner Photo with recent graduates in 2026.
  </div>
  <div class="col-sm">
    <img src="/images/team/P1.jpeg" alt="Recently graduated students in 2018"/>
    	Not so recent photo: Lunch Photo with graduated students in 2018, with <a href="https://cispa.de/en/people/c01mabo">Marcel Böhme</a>, <a href="https://mechtaev.com/">Sergey Mechtaev</a>, <a href="https://thuanpv.github.io/">Van-Thuan Pham</a> and <a href="https://www.shinhwei.com/">Shin Hwei Tan</a>. 
  </div>
</div>

<br>

{% comment %} Projects are edited in _data/projects.yml (or Pages CMS). {% endcomment %}

## Current Projects

<ul>
{%- for p in site.data.projects %}{% if p.current %}
  <li>{% include project-line.html p=p bold=p.bold %}</li>
{%- endif %}{% endfor %}
</ul>

## Sample Past Projects

<ul>
{%- for p in site.data.projects %}{% unless p.current %}
  <li>{% include project-line.html p=p %}</li>
{%- endunless %}{% endfor %}
</ul>

## Recent News

{% comment %} Edit news in the _news/ folder (or Pages CMS); this list updates itself. {% endcomment %}
{% assign items = site.news | where: "show_on_main", true | sort: "date" | reverse %}
{% include news-list.html items=items page="/news/" %}

<br>
