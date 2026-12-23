---
layout: page
title: "News"
permalink: /news/index.html
---

<img src="/images/TSSlogo.jpg" width="400" height="400" alt="TSS group working with emerging waves in tech"/>

{% comment %}
  News items live in the _news/ folder, one file per item.
  To add news, add a file there (or use Pages CMS) - this page updates itself.
{% endcomment %}

## News

{% assign items = site.news | where: "show_on_main", true | sort: "date" | reverse %}
{% include news-list.html items=items page="" %}
{% include news-cards.html items=items %}
<br>
