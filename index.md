---
layout: default
title: "Bad Lasagna"
permalink: /
---

{% assign published_comics = site.comics | where: "status", "published" | sort: "comic_order" %}
{% assign latest_comic = published_comics | last %}
{% assign first_comic = published_comics | first %}
{% assign previous_comic = nil %}
{% for comic in published_comics %}
	{% if comic.comic_order < latest_comic.comic_order %}
		{% assign previous_comic = comic %}
	{% endif %}
{% endfor %}

{% if latest_comic %}
<section class="home-latest" aria-labelledby="home-latest-title">
	<div class="home-latest-heading">
		<p class="home-eyebrow">Latest comic</p>
		<h1 id="home-latest-title">{{ latest_comic.title | escape }}</h1>
	</div>

	{% assign comic_number = latest_comic.comic_order | default: 0 | prepend: "000" | slice: -3, 3 %}
	<div class="home-comic-feature">
		<a class="home-comic-art-link" href="{{ latest_comic.image | relative_url }}" aria-label="Open the full-size comic artwork">
			<img class="home-comic-art" src="{{ latest_comic.image | relative_url }}" alt="Comic {{ comic_number }}: {{ latest_comic.title | escape }}. Open the full-size comic artwork." fetchpriority="high">
		</a>
		<div class="home-comic-details">
			<p class="home-comic-number">Comic {{ comic_number }}</p>
			{% if latest_comic.published_date %}
				<time class="home-comic-date" datetime="{{ latest_comic.published_date | date_to_xmlschema }}">{{ latest_comic.published_date | date: "%b %-d, %Y" }}</time>
			{% endif %}
			{% if latest_comic.description %}
				<p class="home-comic-description">{{ latest_comic.description | escape }}</p>
			{% endif %}
			<a class="btn btn-pink home-read-button" href="{{ latest_comic.url | relative_url }}">Read Full Comic <span aria-hidden="true">→</span></a>

			<nav class="home-comic-nav" aria-label="Comic reading navigation">
				{% if first_comic and first_comic.url != latest_comic.url %}
					<a class="btn btn-yellow" href="{{ first_comic.url | relative_url }}">First</a>
				{% endif %}
				{% if previous_comic %}
					<a class="btn btn-purple" href="{{ previous_comic.url | relative_url }}">Previous</a>
				{% else %}
					<span class="home-nav-unavailable" aria-disabled="true">Previous</span>
				{% endif %}
				<a class="btn btn-purple" href="{{ latest_comic.url | relative_url }}" aria-current="page">Latest</a>
			</nav>
		</div>
	</div>
</section>
{% else %}
<section class="home-latest" aria-labelledby="home-latest-title">
	<p class="home-eyebrow">The cosmic filing cabinet is quiet</p>
	<h1 id="home-latest-title">A new comic is on its way.</h1>
	<p>Browse the archive while the next episode is being prepared.</p>
	<a class="btn btn-purple" href="{{ '/archive/' | relative_url }}">Visit the Comic Archive</a>
</section>
{% endif %}

<section class="home-explore" aria-labelledby="home-explore-title">
	<h2 id="home-explore-title" class="home-section-title">Explore the Lasagna-verse</h2>
	<nav class="home-card-grid" aria-label="Explore Bad Lasagna">
		<a class="home-card home-card-archive" href="{{ '/archive/' | relative_url }}">
			<span class="home-card-mark" aria-hidden="true">▤</span>
			<h3>Comic Archive</h3>
			<p>Read from the beginning and browse every episode. <span aria-hidden="true">→</span></p>
		</a>
		<a class="home-card home-card-characters" href="{{ '/about/' | relative_url }}">
			<span class="home-card-mark" aria-hidden="true">♧</span>
			<h3>Meet the Characters</h3>
			<p>Get to know Harriett, Kelsey, Echo, and Pam. <span aria-hidden="true">→</span></p>
		</a>
		<a class="home-card home-card-blog" href="{{ '/blog/' | relative_url }}">
			<span class="home-card-mark" aria-hidden="true">✎</span>
			<h3>Comic Blog</h3>
			<p>Behind the scenes, process notes, and more. <span aria-hidden="true">→</span></p>
		</a>
		<a class="home-card home-card-resources" href="{{ '/resources/' | relative_url }}">
			<span class="home-card-mark" aria-hidden="true">✿</span>
			<h3>Resources</h3>
			<p>Tools, fonts, and art supplies I use. <span aria-hidden="true">→</span></p>
		</a>
	</nav>
</section>

<section class="home-about" aria-labelledby="home-about-title">
	<div class="home-about-copy">
		<p class="home-eyebrow">A small introduction</p>
		<h2 id="home-about-title">About Bad Lasagna</h2>
		<p>Bad Lasagna is a 4-panel, gag-a-day style weekly comic about cosmic bureaucracy, awkward situations, emotional labor, and the daemons' eternal battle to keep the scales balanced.</p>
		<p>It's a place where edible boyfriends, cosmic auditors, period fairies, and ancient not-dogs all coexist in a universe that's strange and only slightly on fire.</p>
		<a class="btn btn-yellow" href="{{ '/about/' | relative_url }}">More about the comic <span aria-hidden="true">→</span></a>
	</div>
	<img class="home-about-art" src="{{ '/assets/images/blog/001_Harriett_Turnaround.jpg' | relative_url }}" alt="Pencil character design sheet of Harriett, showing front, side, and back views and expression sketches." loading="lazy">
</section>

<section class="home-schedule" aria-labelledby="home-schedule-title">
	<h2 id="home-schedule-title">On the menu</h2>
	<p>New episodes are served fresh every Wednesday.</p>
	<a class="btn btn-pink" href="https://ko-fi.com/badlasagna">Support the comic on Ko-fi</a>
</section>
