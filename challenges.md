---
layout: default
title: "Comic Challenges"
permalink: /challenges/
---

<section class="challenge-index" aria-labelledby="challenges-title">
  <header class="challenge-intro">
    <p class="home-eyebrow">Creative experiments and cosmic paperwork</p>
    <h1 id="challenges-title">Comic Challenges</h1>
    <p>Follow ongoing projects, publishing goals, and other comic-making challenges.</p>
  </header>

  {% assign challenges = site.challenges | sort: "start_date" | reverse %}
  {% if challenges.size > 0 %}
    <div class="challenge-list">
      {% for challenge in challenges %}
        {% assign real_entries = challenge.entries | where_exp: "entry", "entry.published == true" %}
        {% assign entry_count = real_entries | size %}
        <article class="challenge-list-item">
          {% if challenge.status %}<span class="challenge-status">{{ challenge.status | escape }}</span>{% endif %}
          <h2><a class="internal-link" href="{{ challenge.url | relative_url }}">{{ challenge.title | escape }}</a></h2>
          {% if challenge.summary %}<p>{{ challenge.summary | escape }}</p>{% endif %}
          {% if challenge.start_date %}
            <p>Started {{ challenge.start_date | date: "%b %-d, %Y" }} · {{ entry_count }} comics logged</p>
          {% endif %}
        </article>
      {% endfor %}
    </div>
  {% else %}
    <p class="challenge-empty">No challenges are listed yet.</p>
  {% endif %}
</section>