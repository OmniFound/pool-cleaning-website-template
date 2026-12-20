/*
 * Saltline Pool Care: shared behavior for every page in the set. No libraries.
 *
 * Every page reads and works without this file: the prices, photos, steps, towns and
 * forms are all in the HTML. The script only adds behavior, and each part looks for
 * its own markup, so a page uses a part simply by including it:
 *
 *   setUpMenu()        the menu on small screens               .menu-button, #site-nav
 *   setUpHeroVideo()   the pool video, after the page loads     [data-hero-video], [data-video-toggle]
 *   setUpTicker()      the moving strip of towns and promises   [data-ticker], [data-ticker-toggle]
 *   setUpRail()        Previous, Next and arrow keys on a rail  [data-rail], [data-rail-track]
 *   setUpCompare()     before and after slider                  [data-compare], [data-compare-hint]
 *   setUpStory()       sticky photo for a list of steps         [data-story], [data-story-step]
 *   setUpPlanPicker()  the live monthly price                   [data-plan-picker]
 *   setUpZipCheck()    "Do you cover my area?"                  [data-zip-check], links with [data-zips]
 *   setUpOnScreen()    moving parts run only while on screen    .ripple, [data-ticker]
 *   setUpPhoneBar()    the phone bar steps aside at the form    .phonebar, #quote form
 */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canAnimate = () => !reducedMotion.matches && typeof Element.prototype.animate === 'function';

  /* A short settle-in for a value that has just changed (the plan price, the ZIP answer). Never for reduced motion. */
  const settle = (el, distance = '0.35em') => {
    if (!el || !canAnimate()) return;
    el.animate(
      [{ opacity: 0, transform: `translateY(${distance})` }, { opacity: 1, transform: 'none' }],
      { duration: 340, easing: 'cubic-bezier(0.22, 0.7, 0.2, 1)' }
    );
  };

  /* Runs a task once the page has fully loaded and the browser has a quiet moment. */
  const afterLoad = (task) => {
    const idle = () => ('requestIdleCallback' in window ? window.requestIdleCallback(task, { timeout: 2500 }) : window.setTimeout(task, 300));
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
  };

  /* 1. Menu on small screens. Without the script the Menu link jumps to the same links in the footer. */
  function setUpMenu() {
    const button = document.querySelector('.menu-button');
    const nav = document.getElementById('site-nav');
    if (!button || !nav) return;
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Close' : 'Menu';
    };
    button.setAttribute('role', 'button');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(!nav.classList.contains('is-open'));
    });
    button.addEventListener('keydown', (event) => {
      if (event.key === ' ') { event.preventDefault(); button.click(); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); button.focus(); }
    });
    /* A tap outside the menu, or on one of its links, closes it. */
    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open') || event.target === button) return;
      if (!nav.contains(event.target) || event.target.closest('a')) setOpen(false);
    });
  }

  /*
   * 2. The pool video in the hero.
   * The poster image is already on screen and is what Google's speed measure counts. The video gets
   * its sources only here, after the page has loaded, and only on screens at least 700px wide, when
   * the visitor has not asked for reduced motion and has not turned on Save-Data. It fades in once it
   * is playing, pauses while it is off screen, and has a pause button that stays paused if pressed.
   */
  function setUpHeroVideo() {
    const video = document.querySelector('[data-hero-video]');
    if (!video) return;
    const hero = video.closest('.hero') || video.parentElement;
    const toggle = hero.querySelector('[data-video-toggle]');
    const wide = window.matchMedia('(min-width: 700px)');
    const saveData = navigator.connection && navigator.connection.saveData === true;
    if (!wide.matches || reducedMotion.matches || saveData) return;

    let pausedByVisitor = false;
    let onScreen = true;

    const play = () => {
      const attempt = video.play();
      if (attempt && attempt.catch) attempt.catch(() => {});  // A browser that blocks it simply keeps the poster.
    };
    const setToggle = (paused) => {
      if (!toggle) return;
      toggle.textContent = paused ? 'Play video' : 'Pause video';
      toggle.dataset.state = paused ? 'paused' : 'playing';
    };

    const start = () => {
      if (reducedMotion.matches) return;
      video.querySelectorAll('source[data-src]').forEach((source) => {
        source.src = source.dataset.src;
        source.removeAttribute('data-src');
      });
      video.muted = true;
      video.addEventListener('playing', () => {
        hero.classList.add('is-playing');
        if (toggle) toggle.hidden = false;
        setToggle(false);
      }, { once: true });
      video.load();
      if (onScreen) play();
    };

    if (toggle) {
      toggle.addEventListener('click', () => {
        if (video.paused) { pausedByVisitor = false; play(); setToggle(false); }
        else { pausedByVisitor = true; video.pause(); setToggle(true); }
      });
    }

    /* No need to keep decoding a video nobody can see. */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (!video.currentSrc) return;
        if (onScreen && !pausedByVisitor) play();
        else if (!onScreen) video.pause();
      }).observe(hero);
    }

    /* If the visitor turns on reduced motion while the page is open, the video stops and the poster stays. */
    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches) return;
      video.pause();
      hero.classList.remove('is-playing');
      if (toggle) toggle.hidden = true;
    });

    afterLoad(start);
  }

  /*
   * 3. The ticker. The list is in the HTML once; here it is doubled (the copy hidden from screen
   * readers) so the CSS can loop it, and its pause button appears. For reduced motion nothing is
   * added: the strip stays still and can be scrolled sideways.
   */
  function setUpTicker() {
    if (reducedMotion.matches) return;
    document.querySelectorAll('[data-ticker]').forEach((ticker) => {
      const track = ticker.querySelector('.ticker__track');
      const group = track && track.querySelector('.ticker__group');
      if (!group) return;
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
      ticker.classList.add('is-ready');

      const toggle = ticker.querySelector('[data-ticker-toggle]');
      if (!toggle) return;
      toggle.hidden = false;
      toggle.dataset.state = 'playing';
      toggle.addEventListener('click', () => {
        const paused = ticker.classList.toggle('is-paused');
        toggle.dataset.state = paused ? 'paused' : 'playing';
        toggle.setAttribute('aria-label', paused ? 'Play the moving strip' : 'Pause the moving strip');
      });
    });
  }

  /*
   * 4. The rail. It is a native scroller, so it already works by touch, trackpad and scrollbar.
   * This adds Previous and Next buttons that move one card at a time, and the arrow keys.
   * It never moves on its own.
   */
  function setUpRail() {
    document.querySelectorAll('[data-rail]').forEach((rail) => {
      const track = rail.querySelector('[data-rail-track]');
      const controls = rail.querySelector('[data-rail-controls]');
      const prev = rail.querySelector('[data-rail-prev]');
      const next = rail.querySelector('[data-rail-next]');
      if (!track || !prev || !next) return;

      const stepSize = () => {
        const card = track.firstElementChild;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
      };
      const go = (direction) => track.scrollBy({ left: direction * stepSize(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      const update = () => {
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      };

      prev.addEventListener('click', () => go(-1));
      next.addEventListener('click', () => go(1));
      track.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
      });
      let frame = 0;
      track.addEventListener('scroll', () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
      }, { passive: true });
      window.addEventListener('resize', update);

      if (controls) controls.hidden = false;
      rail.classList.add('is-ready');
      update();
    });
  }

  /*
   * 5. Before and after. Without the script the two photos sit side by side. With it they stack and
   * a range input over the photo moves the line, by mouse, touch or arrow keys. The first time the
   * slider comes on screen the line makes one small nudge, so it is clear it can be moved.
   */
  function setUpCompare() {
    document.querySelectorAll('[data-compare]').forEach((box) => {
      const range = box.querySelector('input[type="range"]');
      if (!range) return;
      const set = (value) => {
        box.style.setProperty('--compare-pos', `${value}%`);
        range.setAttribute('aria-valuetext', `${Math.round(value)}% before, ${Math.round(100 - value)}% after`);
      };
      let touched = false;
      range.hidden = false;
      range.addEventListener('input', () => { touched = true; set(Number(range.value)); });
      set(Number(range.value));
      box.classList.add('is-ready');
      const section = box.closest('section') || document;
      section.querySelectorAll('[data-compare-hint]').forEach((hint) => { hint.hidden = false; });

      if (!canAnimate() || !('IntersectionObserver' in window)) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startValue = Number(range.value);
        const startTime = performance.now();
        const duration = 1500;
        const step = (now) => {
          if (touched) return;
          const t = Math.min(1, (now - startTime) / duration);
          const value = startValue - 14 * Math.sin(t * Math.PI * 2) * (1 - t);  // out to the left, past the middle, and home
          set(value);
          if (t < 1) requestAnimationFrame(step);
          else set(startValue);
        };
        window.setTimeout(() => requestAnimationFrame(step), 350);
      }, { threshold: 0.5 });
      observer.observe(box);
    });
  }

  /*
   * 6. The scroll story. The steps and their photos are all in the HTML, so a phone, or a browser
   * without this script, shows a plain list with a photo for every step. Here the photos are copied
   * into one sticky panel (hidden from screen readers, as the list already says it all), and the
   * panel shows the photo of whichever step is in the middle of the screen. CSS only uses the panel
   * on wide screens.
   */
  function setUpStory() {
    if (!('IntersectionObserver' in window)) return;
    document.querySelectorAll('[data-story]').forEach((story) => {
      const steps = [...story.querySelectorAll('[data-story-step]')];
      if (!steps.length) return;

      const stage = document.createElement('div');
      stage.className = 'story__stage';
      stage.setAttribute('aria-hidden', 'true');
      const frames = steps.map((step) => {
        const frame = document.createElement('div');
        frame.className = 'story__frame';
        const visual = step.querySelector('.story__photo, .msg');
        if (visual) {
          const copy = visual.cloneNode(true);
          copy.classList.remove('story__photo');
          copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
          if (visual.classList.contains('msg')) frame.classList.add('story__frame--msg');
          frame.append(copy);
        }
        stage.append(frame);
        return frame;
      });
      const count = document.createElement('p');
      count.className = 'story__count';
      stage.append(count);
      story.append(stage);

      let current = -1;
      const activate = (index) => {
        if (index === current || index < 0) return;
        current = index;
        steps.forEach((step, n) => step.classList.toggle('is-active', n === index));
        frames.forEach((frame, n) => frame.classList.toggle('is-active', n === index));
        count.textContent = `Step ${index + 1} of ${steps.length}`;
      };
      activate(0);
      story.classList.add('is-ready');

      /* A step counts as current when it crosses a thin line across the middle of the screen. */
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) activate(steps.indexOf(entry.target)); });
      }, { rootMargin: '-48% 0px -48% 0px' });
      steps.forEach((step) => observer.observe(step));

      /* Once the story is off screen, the panel goes back to its first step below it and its last step above it. */
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const box = story.getBoundingClientRect();
          if (box.top > window.innerHeight) activate(0);
          else if (box.bottom < 0) activate(steps.length - 1);
        });
      }, { passive: true });
    });
  }

  /*
   * 7. The plan picker. The total adds the plan price to the pool size price and settles in when it
   * changes. "Get a free quote" carries the choice down into the quote form, if the page has one.
   */
  function setUpPlanPicker() {
    document.querySelectorAll('[data-plan-picker]').forEach((picker) => {
      const total = picker.querySelector('[data-plan-total]');
      const output = picker.querySelector('[data-plan-output]');
      const summary = picker.querySelector('[data-plan-summary]');
      const quoteLink = picker.querySelector('[data-plan-quote]');
      if (!total || !output) return;

      const chosen = () => ({
        plan: picker.querySelector('input[data-price]:checked'),
        size: picker.querySelector('input[data-add]:checked'),
      });

      const update = (animate) => {
        const { plan, size } = chosen();
        if (!plan || !size) return;
        const price = Number(plan.dataset.price) + Number(size.dataset.add || 0);
        const text = `$${price}`;
        if (output.value !== text) {
          output.value = text;
          if (animate) settle(output, '0.25em');
        }
        if (summary) summary.textContent = `${plan.dataset.label} for a pool ${size.dataset.label}. No contract.`;
      };

      picker.addEventListener('change', () => update(true));
      total.hidden = false;
      update(false);

      if (quoteLink) {
        quoteLink.addEventListener('click', () => {
          const { plan, size } = chosen();
          const service = document.getElementById('quote-service');
          const poolSize = document.getElementById('quote-size');
          const message = document.getElementById('quote-message');
          if (service) service.value = 'Weekly pool service';
          if (poolSize && size) poolSize.value = size.value;
          if (message && !message.value && plan) message.value = `I'm interested in ${plan.dataset.label.toLowerCase()} (${output.value} a month).`;
        });
      }
    });
  }

  /*
   * 8. "Do you cover my area?" Checks a ZIP code against the ZIP codes written on the town links
   * (data-zips) and answers in words, with a link to that town's page. Without the script the form
   * sends the visitor to the service area page.
   */
  function setUpZipCheck() {
    const towns = [...document.querySelectorAll('a[data-zips]')];
    document.querySelectorAll('[data-zip-check]').forEach((form) => {
      const input = form.querySelector('input');
      const answer = form.querySelector('[data-zip-answer]');
      if (!input || !answer) return;
      const phone = form.dataset.phone || '';
      /* The script gives its own answer in words, so the browser's generic warning is not needed. */
      form.noValidate = true;
      const tel = form.dataset.tel || '';

      const link = (href, text) => {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        return a;
      };
      const strong = (text) => {
        const b = document.createElement('strong');
        b.textContent = text;
        return b;
      };

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const zip = input.value.replace(/\D/g, '');
        answer.replaceChildren();

        if (zip.length !== 5) {
          answer.dataset.state = 'error';
          answer.append('Please enter a five-digit ZIP code, like 85399.');
          input.focus();
        } else {
          const town = towns.find((a) => a.dataset.zips.split(/\s+/).includes(zip));
          if (town) {
            const name = town.dataset.town;
            answer.dataset.state = 'yes';
            answer.append(strong(`Yes, we cover ${zip}.`), ` That’s ${name}, and our routes run there Monday to Saturday. `, link(town.getAttribute('href'), `Pool cleaning in ${name}`));
          } else {
            answer.dataset.state = 'no';
            answer.append(strong('We don’t cover that ZIP yet.'), ' Call ', link(`tel:${tel}`, phone), ' and we’ll tell you whether a route is coming your way.');
          }
        }
        settle(answer, '-0.4rem');
      });
    });
  }

  /* 9. The rippling light and the ticker only move while they are on screen. The movement itself is CSS (site.css, 8. Motion). */
  function setUpOnScreen() {
    const parts = document.querySelectorAll('.ripple, [data-ticker]');
    if (!parts.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
    }, { rootMargin: '80px 0px' });
    parts.forEach((part) => observer.observe(part));
  }

  /* 10. The phone bar slides away while the quote form is on screen, so it never sits on top of the fields. */
  function setUpPhoneBar() {
    const bar = document.querySelector('.phonebar');
    const form = document.querySelector('#quote form');
    if (!bar || !form || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(([entry]) => {
      bar.classList.toggle('is-away', entry.isIntersecting);
    }, { threshold: 0.05 }).observe(form);
  }

  setUpMenu();
  setUpHeroVideo();
  setUpTicker();
  setUpRail();
  setUpCompare();
  setUpStory();
  setUpPlanPicker();
  setUpZipCheck();
  setUpOnScreen();
  setUpPhoneBar();
})();
