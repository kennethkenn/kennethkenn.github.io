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
          Independent engineer and designer. One person accountable for the whole build:
          the data model, the API, the interface, and the details that make it feel finished.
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

      <div class="hero-illustration" aria-hidden="true">
        <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.35"/>
            </pattern>
          </defs>
          <rect width="240" height="240" fill="url(#hero-grid)"/>
          <circle cx="120" cy="120" r="72" fill="none" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
          <circle cx="120" cy="120" r="40" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.4"/>
          <path d="M 48 120 L 192 120 M 120 48 L 120 192" stroke="var(--accent)" stroke-width="0.8" opacity="0.5"/>
          <rect x="104" y="104" width="32" height="32" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1"/>
        </svg>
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

      <div class="work-index">
        {% for project in featured %}
        <a class="work-row"
          href="{% if project.demo and project.demo != '#' %}{{ project.demo }}{% elsif project.github and project.github != '#' %}{{ project.github }}{% else %}{{ '/projects' | relative_url }}{% endif %}"
          {% if project.github and project.github != '#' %}target="_blank" rel="noopener"{% endif %}>
          <img class="work-row-thumb" src="{{ project.image | relative_url }}" alt="" loading="lazy" decoding="async">
          <span class="work-row-title">{{ project.title }}</span>
          <span class="work-row-outcome">{{ project.outcome | default: project.description | truncatewords: 18 }}</span>
          <span class="work-row-stack">{{ project.tech }}</span>
          <span class="work-row-arrow" aria-hidden="true">↗</span>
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
            Most clients arrive with a rough idea, a stalled build, or a product that has outgrown
            its first version. I can step in at any point and own the path to launch.
          </p>
        </div>
      </div>

      <div class="service-rows">
        <article class="service-row">
          <div>
            <h3>Web app development</h3>
            <p class="service-best">Best for founders shipping a first or second version.</p>
          </div>
          <div class="service-detail">
            <p>New products, MVPs, and internal tools, designed and built as one coherent system.</p>
            <ul class="service-list">
              <li>Product scoping and UX flows</li>
              <li>Responsive front end in React, Next.js, or Angular</li>
              <li>Backend, database, and deployment</li>
              <li>Documentation and a clean handover</li>
            </ul>
          </div>
        </article>

        <article class="service-row">
          <div>
            <h3>Backend &amp; APIs</h3>
            <p class="service-best">Best for products with real data and real users.</p>
          </div>
          <div class="service-detail">
            <p>Services that stay fast and predictable as usage grows, and stay easy to change.</p>
            <ul class="service-list">
              <li>Data modelling and SQL design</li>
              <li>REST APIs and third-party integrations</li>
              <li>Authentication and access control</li>
              <li>Tests, logging, and observability</li>
            </ul>
          </div>
        </article>

        <article class="service-row">
          <div>
            <h3>Performance &amp; reliability</h3>
            <p class="service-best">Best for a product that has outgrown its first build.</p>
          </div>
          <div class="service-detail">
            <p>Find out why it's slow, fragile, or expensive, then fix the cause instead of the symptom.</p>
            <ul class="service-list">
              <li>Profiling and load testing</li>
              <li>Refactoring and caching strategies</li>
              <li>Database query tuning</li>
              <li>Monitoring and alerting</li>
            </ul>
          </div>
        </article>

        <article class="service-row">
          <div>
            <h3>Product design &amp; UI</h3>
            <p class="service-best">Best for teams who care how the product feels.</p>
          </div>
          <div class="service-detail">
            <p>Interfaces that explain themselves: clear, consistent, and comfortable to use.</p>
            <ul class="service-list">
              <li>UX audits and wireframes</li>
              <li>Design systems and reusable components</li>
              <li>Accessible, responsive interfaces</li>
              <li>Interaction and motion detail</li>
            </ul>
          </div>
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
          <span class="step-num">01</span>
          <h3>Intro call</h3>
          <p>A 30-minute conversation about the goal, the constraints, and what success looks like. You'll leave with an honest recommendation, even if we don't work together.</p>
        </article>
        <article class="step">
          <span class="step-num">02</span>
          <h3>Written proposal</h3>
          <p>Scope, timeline, milestones, and a fixed price. Nothing starts until the plan is clear and you're comfortable with it.</p>
        </article>
        <article class="step">
          <span class="step-num">03</span>
          <h3>Build in the open</h3>
          <p>A shared board, a staging link, and a demo every week. You watch the product take shape instead of waiting for a reveal.</p>
        </article>
        <article class="step">
          <span class="step-num">04</span>
          <h3>Launch &amp; handover</h3>
          <p>Deployment, documentation, and a clean handover. The code is yours, and I stay available for 30 days after launch.</p>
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
          I'm a full-stack engineer and designer with a soft spot for systems, clean interfaces,
          and software that lasts. The Mint Coder is my independent practice, small by design so
          the work stays personal.
        </p>
      </div>
      <a href="{{ '/about' | relative_url }}" class="link-arrow">Read the full story <span aria-hidden="true">→</span></a>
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

      <div class="engage-table">
        <div class="engage-row engage-row--head" aria-hidden="true">
          <span>Format</span>
          <span>Good for</span>
          <span>Includes</span>
          <span></span>
        </div>

        <div class="engage-row">
          <div class="engage-name">
            <span class="engage-tag">Fixed scope</span>
            <h3>Project build</h3>
          </div>
          <p class="engage-for">A defined product, from first sketch to launch.</p>
          <ul class="engage-list">
            <li>Discovery and UX</li>
            <li>Design and development</li>
            <li>Weekly demos</li>
            <li>30 days of post-launch support</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Discuss a project <span aria-hidden="true">→</span></a>
        </div>

        <div class="engage-row">
          <div class="engage-name">
            <span class="engage-tag">Ongoing</span>
            <h3>Product partnership</h3>
          </div>
          <p class="engage-for">A senior engineer on call for the long haul.</p>
          <ul class="engage-list">
            <li>Continuous improvements</li>
            <li>New features and fixes</li>
            <li>Performance and reliability</li>
            <li>Flexible monthly scope</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Talk about a retainer <span aria-hidden="true">→</span></a>
        </div>

        <div class="engage-row">
          <div class="engage-name">
            <span class="engage-tag">Short engagement</span>
            <h3>Technical audit</h3>
          </div>
          <p class="engage-for">A clear diagnosis of what's slowing you down.</p>
          <ul class="engage-list">
            <li>Code and architecture review</li>
            <li>Performance profiling</li>
            <li>Prioritised fixes</li>
            <li>A written report</li>
          </ul>
          <a href="{{ '/contacts' | relative_url }}" class="link-arrow">Request an audit <span aria-hidden="true">→</span></a>
        </div>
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
