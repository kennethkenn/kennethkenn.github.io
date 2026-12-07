---
layout: default
title: Contact
description: Start a project with Kenneth Buchunju. Share what you're building and get a reply within 48 hours.
---

<section class="contact-section">
  <header class="page-hero contact-hero">
    <div class="container contact-hero-inner">
      <div class="page-hero-main">
        <p class="contact-kicker">contact</p>
        <h1 class="display">Tell me what you're building.</h1>
        <p class="hero-tagline">A rough idea is enough. Share the product, the timeline, and where you're stuck. I'll reply within two working days.</p>
      </div>
      <div class="contact-hero-badge">
        <span class="contact-hero-status"><span class="status-dot" aria-hidden="true"></span>Open for projects</span>
        <span class="contact-hero-note">Remote · reply within 48 hours</span>
      </div>
    </div>
  </header>

  <div class="container contact-layout">
    <div class="contact-form-container contact-form-panel">
      <div class="form-head">
        <div class="form-head-main">
          <span class="form-eyebrow">project brief</span>
          <h2>Start the conversation</h2>
        </div>
        <span class="form-ref">response &lt; 48h</span>
      </div>

      <form action="https://formspree.io/f/mbdlnwzw" method="POST">
        <div class="form-grid">
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your name" autocomplete="name" required>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" placeholder="you@company.com" autocomplete="email" required>
          </div>
        </div>

        <div class="form-group">
          <label for="message">What are you building?</label>
          <textarea id="message" name="message" rows="6" placeholder="The product, the problem, and what a good outcome would look like…" required></textarea>
        </div>

        <!-- Honeypot: hidden from people, tempting to bots -->
        <div class="hp-field" aria-hidden="true">
          <label for="company-website">Leave this field empty</label>
          <input type="text" id="company-website" name="_gotcha" tabindex="-1" autocomplete="off">
        </div>

        <p class="form-status" data-form-status role="status" aria-live="polite" tabindex="-1" hidden></p>

        <button type="submit" class="btn-submit" id="contact-submit">
          <span class="btn-text">Send project brief</span>
          <span class="btn-loader" hidden>Sending…</span>
        </button>
      </form>
    </div>

    <aside class="contact-panel">
      <p class="contact-panel-label">direct</p>

      <a class="contact-email" href="mailto:{{ site.email }}">
        <span class="contact-email-icon" aria-hidden="true">{% include icons.html name="mail" %}</span>
        <span>{{ site.email | split: "@" | first }}@<wbr>{{ site.email | split: "@" | last }}</span>
      </a>

      <button type="button" class="copy-email" data-copy-email data-email="{{ site.email }}">
        <span class="copy-email-icon" aria-hidden="true">{% include icons.html name="copy" %}</span>
        <span data-copy-label>Copy address</span>
      </button>

      <dl class="contact-facts">
        <div>
          <dt><span class="contact-fact-icon" aria-hidden="true">{% include icons.html name="clock" %}</span>Reply</dt>
          <dd>Within 48 hours</dd>
        </div>
        <div>
          <dt><span class="contact-fact-icon" aria-hidden="true">{% include icons.html name="pin" %}</span>Based</dt>
          <dd>Remote, worldwide</dd>
        </div>
      </dl>

      <div class="contact-links-block">
        <p class="contact-links-head">elsewhere</p>
        <ul class="contact-links contact-links--grid">
          <li>
            <a href="https://github.com/kennethkenn" rel="me noopener" target="_blank">
              <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="github" %}</span>
              <span>GitHub</span>
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/kenneth-buchunju" rel="me noopener" target="_blank">
              <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="linkedin" %}</span>
              <span>LinkedIn</span>
            </a>
          </li>
          <li>
            <a href="{{ '/feed.xml' | relative_url }}">
              <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="rss" %}</span>
              <span>RSS</span>
            </a>
          </li>
        </ul>
      </div>
    </aside>
  </div>

  <div class="container contact-extras">
    <section class="contact-prep-panel" aria-labelledby="contact-prep-title">
      <div class="contact-prep-head">
        <span class="contact-prep-icon" aria-hidden="true">{% include icons.html name="check" %}</span>
        <div>
          <h2 id="contact-prep-title">Helpful to include</h2>
          <p>Not required, but it helps me reply with something useful.</p>
        </div>
      </div>

      <ul class="contact-prep-grid">
        <li>
          <span>01</span>
          <strong>The outcome</strong>
          <p>What should be different when this is done?</p>
        </li>
        <li>
          <span>02</span>
          <strong>Timeline or budget</strong>
          <p>Any constraints, even a rough range.</p>
        </li>
        <li>
          <span>03</span>
          <strong>Current product</strong>
          <p>A link or repo, if there is one.</p>
        </li>
      </ul>
    </section>

    <p class="contact-note">Nothing here is a commitment. The first call is a chance to compare notes and decide whether I'm the right fit.</p>
  </div>
</section>
