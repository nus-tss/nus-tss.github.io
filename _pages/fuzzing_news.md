---
layout: fuzzing
title: "News"
permalink: /fuzzing/news/index.html
---

{% comment %}
  News items live in the _news/ folder, one file per item.
  Items with "show_on_fuzzing: true" appear here.
{% endcomment %}

{% assign items = site.news | where: "show_on_fuzzing", true | sort: "date" | reverse %}
{% include news-list.html items=items page="" %}
{% include news-cards.html items=items %}
<br>
