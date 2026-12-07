---
layout: default
title: Contact
description: Start a project with Kenneth Buchunju. Share what you're building and get a reply within 48 hours.
---

<section class="contact-section">
  <header class="page-hero">
    <div class="container page-hero-inner">
      <div class="page-hero-main">
        <h1 class="display">Tell me what you're building.</h1>
        <p class="hero-tagline">A rough idea is enough. Send a short note about the product, the timeline, and where you're stuck. I'll reply within two working days.</p>
        <dl class="page-hero-meta">
          <div>
            <dt>Availability</dt>
            <dd>Open for projects</dd>
          </div>
          <div>
            <dt>Reply</dt>
            <dd>Within 48 hours</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Remote, worldwide</dd>
          </div>
        </dl>
      </div>
    </div>
  </header>

  <div class="container contact-layout">
    <div class="contact-form-container">
      <div class="form-head">
        <h2>Project brief</h2>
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

    <aside class="contact-aside">
      <a class="contact-email" href="mailto:{{ site.email }}">
        <span class="contact-email-icon" aria-hidden="true">{% include icons.html name="mail" %}</span>
        <span>{{ site.email | split: "@" | first }}@<wbr>{{ site.email | split: "@" | last }}</span>
      </a>
      <button type="button" class="copy-email" data-copy-email data-email="{{ site.email }}">
        <span class="copy-email-icon" aria-hidden="true">{% include icons.html name="copy" %}</span>
        <span data-copy-label>Copy address</span>
      </button>

      <div class="contact-availability">
        <span class="status-dot" aria-hidden="true"></span>
        Available for select projects
      </div>

      <ul class="contact-links">
        <li>
          <a href="https://github.com/kennethkenn" rel="me noopener" target="_blank">
            <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="github" %}</span>
            <span>GitHub</span>
            <span class="contact-link-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href="https://linkedin.com/in/kenneth-buchunju" rel="me noopener" target="_blank">
            <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="linkedin" %}</span>
            <span>LinkedIn</span>
            <span class="contact-link-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href="{{ '/feed.xml' | relative_url }}">
            <span class="contact-link-icon" aria-hidden="true">{% include icons.html name="rss" %}</span>
            <span>RSS feed</span>
            <span class="contact-link-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>

      <div class="contact-prep">
        <h3>Helpful to include</h3>
        <ul>
          <li>The outcome you're after</li>
          <li>Any timeline or budget range</li>
          <li>Links to the current product, if there is one</li>
        </ul>
      </div>

      <p class="contact-note">Nothing here is a commitment. The first call is a chance to compare notes and decide whether I'm the right fit.</p>
    </aside>
  </div>
</section>
