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
  {% assign active_challenges = challenges | where: "status", "active" %}
  {% assign completed_challenges = challenges | where: "status", "completed" %}
  {% assign other_challenges = challenges | where_exp: "challenge", "challenge.status != 'active'" | where_exp: "challenge", "challenge.status != 'completed'" %}
  {% if challenges.size > 0 %}
    {% if active_challenges.size > 0 %}
      <section class="challenge-list-section" aria-labelledby="active-challenges-heading">
        <h2 class="challenge-list-heading" id="active-challenges-heading">Active Challenges</h2>
        {% include challenge-list.html challenges=active_challenges %}
      </section>
    {% endif %}

    {% if other_challenges.size > 0 %}
      <section class="challenge-list-section" aria-labelledby="other-challenges-heading">
        <h2 class="challenge-list-heading" id="other-challenges-heading">Other Challenges</h2>
        {% include challenge-list.html challenges=other_challenges %}
      </section>
    {% endif %}

    {% if completed_challenges.size > 0 %}
      <section class="challenge-list-section" aria-labelledby="completed-challenges-heading">
        <h2 class="challenge-list-heading" id="completed-challenges-heading">Completed Challenges</h2>
        {% include challenge-list.html challenges=completed_challenges %}
      </section>
    {% endif %}
  {% else %}
    <p class="challenge-empty">No challenges are listed yet.</p>
  {% endif %}
</section>