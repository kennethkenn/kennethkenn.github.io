---
layout: default
title: Journal
description: Notes on systems, backend architecture, performance, and the craft of building software.
---

<section class="blog-section">
  <header class="page-hero">
    <div class="container page-hero-inner">
      <div class="page-hero-main">
        <h1 class="display">Notes on building software that lasts.</h1>
        <p class="hero-tagline">Essays on systems, backend architecture, performance, and the craft of writing code people can maintain. Written while the work is fresh.</p>
        <dl class="page-hero-meta">
          <div>
            <dt>Entries</dt>
            <dd>{{ site.posts.size }} and counting</dd>
          </div>
          <div>
            <dt>Range</dt>
            <dd>Systems, backend, craft</dd>
          </div>
          <div>
            <dt>Cadence</dt>
            <dd>New notes most weeks</dd>
          </div>
        </dl>
      </div>
    </div>
  </header>

  <div class="container blog-body">
    <div class="blog-toolbar">
      <div class="blog-filters" data-blog-filters role="group" aria-label="Filter posts by topic">
        <button type="button" class="filter-chip is-active" data-filter="all" aria-pressed="true">All</button>
        {%- for topic in site.data.blog_topics %}
        <button type="button" class="filter-chip" data-filter="{{ topic.slug }}" aria-pressed="false">{{ topic.label }}</button>
        {%- endfor %}
      </div>
      <p class="filter-status" data-filter-status aria-live="polite"></p>
    </div>

    <div class="blog-grid" data-blog-grid>
      {% for post in site.posts %}
        {%- assign post_topics = "" -%}
        {%- for category in post.categories -%}
          {%- assign category_key = category | downcase -%}
          {%- for topic in site.data.blog_topics -%}
            {%- if topic.categories contains category_key -%}
              {%- unless post_topics contains topic.slug -%}
                {%- assign post_topics = post_topics | append: topic.slug | append: "|" -%}
              {%- endunless -%}
            {%- endif -%}
          {%- endfor -%}
        {%- endfor -%}
        {%- assign words = post.content | number_of_words -%}
        {%- assign mins = words | divided_by: 220 | plus: 1 -%}
        <article class="blog-card" data-topics="{{ post_topics | escape }}">
          <a href="{{ post.url | relative_url }}" class="stretched-link" aria-label="{{ post.title }}"></a>
          <div class="blog-card-content">
            <div class="post-meta">
              <span class="post-glyph" aria-hidden="true">{% include icons.html name="doc" %}</span>
              {{ post.date | date: "%b %-d, %Y" }}
            </div>
            <div>
              <h2>
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h2>
              <p class="post-excerpt">
                {% if post.description %}
                  {{ post.description }}
                {% else %}
                  {{ post.excerpt | strip_html | truncatewords: 24 }}
                {% endif %}
              </p>
            </div>
          </div>
          <div class="blog-card-footer">
            <div class="post-categories">
              {% if post.categories %}
                {% for category in post.categories limit:1 %}
                <span class="category-badge">{{ category }}</span>
                {% endfor %}
              {% endif %}
            </div>
            <span class="blog-read">{{ mins }} min read</span>
            <span class="read-more-link">Read entry</span>
          </div>
        </article>
      {% else %}
        <p>No posts found.</p>
      {% endfor %}
    </div>
  </div>
</section>
