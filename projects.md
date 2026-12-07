---
layout: default
title: Work
description: Selected projects by Kenneth Buchunju - web applications, backend systems, and performance-focused tooling.
---

<section class="archive">
  <header class="page-hero">
    <div class="container page-hero-inner">
      <div class="page-hero-main">
        <h1 class="display">Things built to be used.</h1>
        <p class="hero-tagline">Product applications, backend systems, and low-level tools. Shipped, documented, and built to be maintained.</p>
        <dl class="page-hero-meta">
          <div>
            <dt>Projects</dt>
            <dd>{{ site.data.projects.size }} in the archive</dd>
          </div>
          <div>
            <dt>Range</dt>
            <dd>Web, systems, mobile</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>Available where possible</dd>
          </div>
        </dl>
      </div>
    </div>
  </header>

  <div class="container archive-layout">
    <aside class="archive-side">
      <label class="search-field">
        <span class="search-label"><span class="search-label-icon" aria-hidden="true">{% include icons.html name="search" %}</span>grep ./work</span>
        <input type="search" placeholder="react | spring | sql" data-project-search
          aria-controls="project-grid" autocomplete="off">
      </label>

      <p class="archive-note">Real builds, with source or a working demo where possible.</p>
      <p class="archive-status" data-project-status aria-live="polite"></p>
    </aside>

    <div class="archive-main">
      <div class="projects-grid" id="project-grid" data-project-grid>
        {% for project in site.data.projects %}
        {% assign primary = project.demo %}
        {% if primary == nil or primary == '#' %}{% assign primary = project.github %}{% endif %}
        <article class="project-card" data-project-card
          data-search="{{ project.title | append: ' ' | append: project.tech | append: ' ' | append: project.description | downcase | escape }}">
          <figure class="project-media card-media">
            {% if project.image %}
            <img src="{{ project.image | relative_url }}" alt="Screenshot of {{ project.title }}" loading="lazy" decoding="async">
            {% else %}
            <div class="project-media-fallback" aria-hidden="true"></div>
            {% endif %}
            <span class="project-index" aria-hidden="true">{{ forloop.index | prepend: '00' | slice: -2, 2 }}</span>
          </figure>

          <div class="project-content">
            <span class="project-kicker">{{ project.tech | split: ', ' | first }}</span>
            <h3>
              {% if primary and primary != '#' %}
              <a href="{{ primary }}" target="_blank" rel="noopener">{{ project.title }}</a>
              {% else %}
              {{ project.title }}
              {% endif %}
            </h3>
            <p>{{ project.outcome | default: project.description | truncatewords: 18 }}</p>

            <div class="tech-stack">
              {% assign techs = project.tech | split: ", " %}
              {% for tech in techs limit:4 %}
              <span class="tech-badge">{{ tech }}</span>
              {% endfor %}
            </div>

            <div class="card-actions">
              {% if project.github and project.github != "#" %}
              <a href="{{ project.github }}" target="_blank" rel="noopener" class="card-link"
                aria-label="View the {{ project.title }} source code on GitHub">
                <span class="card-link-icon" aria-hidden="true">{% include icons.html name="github" %}</span>Source
              </a>
              {% endif %}
              {% if project.demo and project.demo != "#" %}
              <a href="{{ project.demo }}" target="_blank" rel="noopener" class="card-link card-link--primary"
                aria-label="Open the {{ project.title }} live demo">
                <span class="card-link-icon" aria-hidden="true">{% include icons.html name="external" %}</span>Live demo
              </a>
              {% endif %}
            </div>
          </div>
        </article>
        {% endfor %}
      </div>
    </div>
  </div>
</section>
