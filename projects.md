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
        <p class="hero-tagline">Product applications, backend systems, and performance-focused tooling. Each one shipped, documented, and built with an eye on how it will be maintained.</p>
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
        <span class="search-label">Search the work</span>
        <input type="search" placeholder="React, Spring, SQL…" data-project-search
          aria-controls="project-grid" autocomplete="off">
      </label>

      <p class="archive-note">Every project here is a real build. Some are client-style product exercises, some are deep dives into the machine. All of them shipped with source or a working demo where possible.</p>
      <p class="archive-status" data-project-status aria-live="polite"></p>
    </aside>

    <div class="archive-main">
      <div class="projects-grid" id="project-grid" data-project-grid>
        {% for project in site.data.projects %}
        {% assign primary = project.demo %}
        {% if primary == nil or primary == '#' %}{% assign primary = project.github %}{% endif %}
        <article class="project-card" data-project-card
          data-search="{{ project.title | append: ' ' | append: project.tech | append: ' ' | append: project.description | downcase | escape }}">
          <div class="project-media card-media">
            {% if project.image %}
            <img src="{{ project.image | relative_url }}" alt="{{ project.title }}" loading="lazy" decoding="async">
            {% else %}
            <div class="project-media-fallback" aria-hidden="true"></div>
            {% endif %}
          </div>

          <div class="project-content">
            <h3>
              {% if primary and primary != '#' %}
              <a href="{{ primary }}" target="_blank" rel="noopener">{{ project.title }}</a>
              {% else %}
              {{ project.title }}
              {% endif %}
            </h3>
            <p>{{ project.outcome | default: project.description }}</p>

            <div class="tech-stack">
              {% assign techs = project.tech | split: ", " %}
              {% for tech in techs %}
              <span class="tech-badge">{{ tech }}</span>
              {% endfor %}
            </div>

            <div class="card-actions">
              {% if project.github and project.github != "#" %}
              <a href="{{ project.github }}" target="_blank" rel="noopener" class="card-link"
                aria-label="View the {{ project.title }} source code on GitHub">
                Source ↗
              </a>
              {% endif %}
              {% if project.demo and project.demo != "#" %}
              <a href="{{ project.demo }}" target="_blank" rel="noopener" class="card-link card-link--primary"
                aria-label="Open the {{ project.title }} live demo">
                Live demo ↗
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
