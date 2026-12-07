---
layout: default
title: The Mint Coder
description: Kenneth Buchunju - independent full-stack engineer and designer building fast, reliable web products for founders and small teams.
---

<div class="home-page">

  <!-- Hero -->
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-main">
        <p class="hero-prompt" aria-hidden="true"><span class="hero-user">kenneth@mint</span><span class="hero-path">:~$</span> <span class="hero-cmd">whoami</span></p>

        <p class="hero-status"><span class="status-dot" aria-hidden="true"></span>Available for new projects</p>

        <h1 class="hero-title">
          I'm Kenneth. I design and build web products, database to interface.
        </h1>

        <p class="hero-desc">
          One person accountable for the whole build: the data model, the API, the interface,
          and the details that make it feel finished.
        </p>

        <div class="hero-actions">
          <a href="{{ '/contacts' | relative_url }}" class="btn btn-primary">
            <span>Start a project</span><span class="btn-ico" aria-hidden="true">{% include icons.html name="arrow" %}</span>
          </a>
          <a href="{{ '/projects' | relative_url }}" class="btn btn-ghost">
            <span>See selected work</span><span class="btn-ghost-arrow" aria-hidden="true">{% include icons.html name="chevron" %}</span>
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <figure class="hero-shot hero-shot--primary">
          <img src="{{ '/assets/images/projects/personal-finance-tracker.webp' | relative_url }}"
            alt="Personal finance dashboard with income, spending, and savings goals" decoding="async">
          <figcaption><span>01</span> Finance dashboard</figcaption>
        </figure>
        <figure class="hero-shot hero-shot--secondary">
          <img src="{{ '/assets/images/projects/enterprise-inventory-system.webp' | relative_url }}"
            alt="Enterprise inventory dashboard with stock levels and a live activity feed" loading="lazy" decoding="async">
          <figcaption><span>02</span> Inventory platform</figcaption>
        </figure>
        <p class="hero-visual-note"><span class="status-dot" aria-hidden="true"></span>selected builds / 2025-26</p>
      </div>

      <dl class="hero-facts">
        <div>
          <dt>Based</dt>
          <dd>Remote, working worldwide</dd>
        </div>
        <div>
          <dt>Reply</dt>
          <dd>Within two working days</dd>
        </div>
        <div>
          <dt>Currently</dt>
          <dd>Building a data engine and a small OS</dd>
        </div>
      </dl>
    </div>
  </section>

  <!-- Selected work -->
  {% assign featured = site.data.projects | where: "featured", true %}
  <section class="section" id="work">
    <div class="container">
      <div class="section-head section-head--split">
        <div class="section-head-main">
          <h2 class="display">Selected work</h2>
          <p class="section-lede">Product applications, backend systems, and low-level tools. A few projects that show the range.</p>
        </div>
        <a href="{{ '/projects' | relative_url }}" class="link-arrow">All projects <span aria-hidden="true">→</span></a>
      </div>

      <div class="work-grid">
        {% for project in featured %}
        {% assign project_href = '/projects' | relative_url %}
        {% if project.demo and project.demo != '#' %}{% assign project_href = project.demo %}
        {% elsif project.github and project.github != '#' %}{% assign project_href = project.github %}{% endif %}
        <a class="work-card" href="{{ project_href }}"
          {% if project.github and project.github != '#' %}target="_blank" rel="noopener"{% endif %}>
          <figure class="work-card-media">
            <img src="{{ project.image | relative_url }}" alt="Screenshot of {{ project.title }}" loading="lazy" decoding="async">
            <span class="work-card-index">0{{ forloop.index }}</span>
          </figure>
          <div class="work-card-body">
            <span class="work-card-kicker">{{ project.tech | split: ', ' | first }}</span>
            <h3>{{ project.title }}</h3>
            <p>{{ project.outcome | default: project.description | truncatewords: 12 }}</p>
            <div class="work-card-tags">
              {% assign project_tech = project.tech | split: ', ' %}
              {% for tech in project_tech limit:3 %}<span>{{ tech }}</span>{% endfor %}
            </div>
            <span class="work-card-cta">Open project <span aria-hidden="true">↗</span></span>
          </div>
        </a>
        {% endfor %}
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="section section--tint" id="services">
    <div class="container">
      <div class="section-head">
        <div class="section-head-main">
          <h2 class="display">What I do</h2>
          <p class="section-lede">
            From a rough idea, a stalled build, or a product outgrowing v1, I can step in and
            own the path to launch.
          </p>
        </div>
      </div>

      <div class="service-grid">
        <article class="service-card">
          <div class="service-card-top">
            <span class="service-icon">{% include icons.html name="window" %}</span>
            <span class="service-index">01</span>
          </div>
          <span class="service-kicker">Founders / v1</span>
          <h3>Web app development</h3>
          <p>New products, MVPs, and internal tools built as one coherent system.</p>
          <ul class="service-tags">
            <li>UX flows</li>
            <li>React / Next</li>
            <li>Backend</li>
            <li>Launch</li>
          </ul>
        </article>

        <article class="service-card">
          <div class="service-card-top">
            <span class="service-icon">{% include icons.html name="db" %}</span>
            <span class="service-index">02</span>
          </div>
          <span class="service-kicker">Data / users</span>
          <h3>Backend &amp; APIs</h3>
          <p>Services that stay fast, predictable, and easy to change as usage grows.</p>
          <ul class="service-tags">
            <li>Data modelling</li>
            <li>REST APIs</li>
            <li>Auth</li>
            <li>Observability</li>
          </ul>
        </article>

        <article class="service-card">
          <div class="service-card-top">
            <span class="service-icon">{% include icons.html name="gauge" %}</span>
            <span class="service-index">03</span>
          </div>
          <span class="service-kicker">Scale / reliability</span>
          <h3>Performance &amp; reliability</h3>
          <p>Find the cause of a slow or fragile system, then fix it properly.</p>
          <ul class="service-tags">
            <li>Profiling</li>
            <li>Caching</li>
            <li>Query tuning</li>
            <li>Monitoring</li>
          </ul>
        </article>

        <article class="service-card">
          <div class="service-card-top">
            <span class="service-icon">{% include icons.html name="pen" %}</span>
            <span class="service-index">04</span>
          </div>
          <span class="service-kicker">Product / interface</span>
          <h3>Product design &amp; UI</h3>
          <p>Interfaces that explain themselves, with a system your team can reuse.</p>
          <ul class="service-tags">
            <li>UX audits</li>
            <li>Design systems</li>
            <li>Accessibility</li>
            <li>Motion</li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <!-- Journal -->
  <section class="section journal-band" id="journal">
    <div class="container journal-layout">
      <div class="journal-intro">
        <h2 class="display">Writing</h2>
        <p class="section-lede">
          Notes on systems, backend architecture, performance, and the craft of keeping software alive.
        </p>
        <a href="{{ '/blog' | relative_url }}" class="link-arrow">Read the journal <span aria-hidden="true">→</span></a>
      </div>

      <ol class="journal-list">
        {% for post in site.posts limit:3 %}
        <li class="journal-item">
          <a href="{{ post.url | relative_url }}">
            <span class="journal-icon" aria-hidden="true">{% include icons.html name="doc" %}</span>
            <time class="journal-date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" }}</time>
            <span class="journal-title">{{ post.title }}</span>
            <span class="journal-topic">{{ post.tags.first | default: post.categories.first }}</span>
          </a>
        </li>
        {% endfor %}
      </ol>
    </div>
  </section>

  <!-- Process -->
  <section class="section" id="process">
    <div class="container">
      <div class="section-head">
        <div class="section-head-main">
          <h2 class="display">How I work</h2>
          <p class="section-lede">
            No black boxes and no surprise invoices. You always know what's happening,
            what's next, and what it costs.
          </p>
        </div>
      </div>

      <div class="process-grid">
        <article class="step">
          <div class="step-top">
            <span class="step-icon">{% include icons.html name="chat" %}</span>
            <span class="step-num">01</span>
          </div>
          <h3>Intro call</h3>
          <p>A 30-minute call about the goal, constraints, and what success looks like.</p>
        </article>
        <article class="step">
          <div class="step-top">
            <span class="step-icon">{% include icons.html name="doc" %}</span>
            <span class="step-num">02</span>
          </div>
          <h3>Written proposal</h3>
          <p>Scope, timeline, milestones, and a fixed price before work begins.</p>
        </article>
        <article class="step">
          <div class="step-top">
            <span class="step-icon">{% include icons.html name="code" %}</span>
            <span class="step-num">03</span>
          </div>
          <h3>Build in the open</h3>
          <p>A shared board and weekly demos, so you watch the product take shape.</p>
        </article>
        <article class="step">
          <div class="step-top">
            <span class="step-icon">{% include icons.html name="rocket" %}</span>
            <span class="step-num">04</span>
          </div>
          <h3>Launch &amp; handover</h3>
          <p>Deployment, documentation, and a clean handover. The code is yours.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- About band -->
  <section class="section section--tight about-band" id="about">
    <div class="container about-band-inner">
      <div class="about-band-copy">
        <h2 class="display">A small practice. The whole build.</h2>
        <p>
          Full-stack engineer and designer with a soft spot for systems, clean interfaces,
          and software that lasts. The Mint Coder is small by design, so the work stays personal.
        </p>
      </div>
      <div class="about-band-visual">
        <div class="about-mosaic" aria-hidden="true">
          <img src="{{ '/assets/images/projects/algorithm-visualizer.webp' | relative_url }}" alt="" loading="lazy" decoding="async">
          <img src="{{ '/assets/images/projects/e-commerce-storefront.webp' | relative_url }}" alt="" loading="lazy" decoding="async">
          <span class="about-mosaic-mark">{% include mark.html %}</span>
        </div>
        <a href="{{ '/about' | relative_url }}" class="link-arrow">Read the full story <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <!-- Engagements -->
  <section class="section section--tint" id="engagements">
    <div class="container">
      <div class="section-head">
        <div class="section-head-main">
          <h2 class="display">Ways to work together</h2>
          <p class="section-lede">
            Every engagement starts with a short call and a written proposal, so you know the
            scope, timeline, and cost before any work begins.
          </p>
        </div>
      </div>

      <div class="engage-cards">
        <article class="engage-card">
          <div class="engage-card-top">
            <span class="engage-icon">{% include icons.html name="package" %}</span>
            <span class="engage-tag">Fixed scope</span>
          </div>
          <h3>Project build</h3>
          <p>A defined product, from first sketch to launch.</p>
          <ul class="engage-list">
            <li>Discovery and UX</li>
            <li>Design and development</li>
            <li>Weekly demos</li>
            <li>30-day support</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Discuss a project <span aria-hidden="true">→</span></a>
        </article>

        <article class="engage-card">
          <div class="engage-card-top">
            <span class="engage-icon">{% include icons.html name="loop" %}</span>
            <span class="engage-tag">Ongoing</span>
          </div>
          <h3>Product partnership</h3>
          <p>A senior engineer on call for the long haul.</p>
          <ul class="engage-list">
            <li>Continuous improvements</li>
            <li>New features and fixes</li>
            <li>Performance work</li>
            <li>Flexible scope</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Talk about a retainer <span aria-hidden="true">→</span></a>
        </article>

        <article class="engage-card">
          <div class="engage-card-top">
            <span class="engage-icon">{% include icons.html name="search" %}</span>
            <span class="engage-tag">Short engagement</span>
          </div>
          <h3>Technical audit</h3>
          <p>A clear diagnosis of what's slowing you down.</p>
          <ul class="engage-list">
            <li>Architecture review</li>
            <li>Performance profiling</li>
            <li>Prioritised fixes</li>
            <li>Written report</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Request an audit <span aria-hidden="true">→</span></a>
        </article>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section" id="faq">
    <div class="container faq-layout">
      <div class="faq-intro">
        <h2 class="display">Questions</h2>
        <p>If yours isn't here, send a note. I answer every message personally.</p>
        <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Ask a question <span aria-hidden="true">→</span></a>
      </div>

      <div class="faq-list">
        <details class="faq-item">
          <summary>How do we start?</summary>
          <p>Send a short note about what you're building and where you're stuck. I'll reply within 48 hours with a few questions and, if it looks like a fit, a link to book a 30-minute call.</p>
        </details>
        <details class="faq-item">
          <summary>How long does a project take?</summary>
          <p>A focused MVP usually takes four to eight weeks; a larger product build runs eight to sixteen. After the first call you'll get a written timeline with milestones, so there are no vague estimates.</p>
        </details>
        <details class="faq-item">
          <summary>How do you price work?</summary>
          <p>Fixed-scope projects are quoted as a single price per milestone. Ongoing work is billed monthly against an agreed scope. You'll always see the cost before work begins, and there are no surprise line items.</p>
        </details>
        <details class="faq-item">
          <summary>Do I own the code?</summary>
          <p>Yes. On final payment, the code, the repository, and the deployment belong to you. I don't use lock-in platforms or hold pieces back.</p>
        </details>
        <details class="faq-item">
          <summary>Can you work with an existing codebase or team?</summary>
          <p>Often, yes. I can join an existing team, pick up a stalled codebase, or work alongside your developers. The first step is a short technical review so we can agree on the safest path.</p>
        </details>
        <details class="faq-item">
          <summary>What if I only need a small fix?</summary>
          <p>Small, well-defined jobs are welcome when the schedule allows. If it's a quick win, I'll tell you, and if it's too small to be worth a project, I'll point you to the right resource.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta" id="contact-cta">
    <div class="container cta-inner">
      <h2 class="display">Have a product worth building?</h2>
      <p class="cta-lede">Tell me what you're working on. I'll reply within 48 hours with honest thoughts on scope, timing, and whether I'm the right fit.</p>
      <div class="cta-actions">
        <a href="{{ '/contacts' | relative_url }}" class="btn btn-light">
          <span>Send a project brief</span><span class="btn-ico" aria-hidden="true">→</span>
        </a>
        <a href="mailto:{{ site.email }}" class="cta-email">{{ site.email }}</a>
      </div>
      <p class="cta-note">Remote, working with teams worldwide. Replies within 48 hours.</p>
    </div>
  </section>

</div>
