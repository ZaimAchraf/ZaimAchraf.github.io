/**
* Template Name: MyResume - v4.8.1
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  let trackedSections = select('#hero, #main section[id]', true)
  const navbarlinksActive = () => {
    let viewportMarker = window.innerHeight * 0.35
    let currentTarget = null

    trackedSections.forEach((section) => {
      let rect = section.getBoundingClientRect()
      if (rect.top <= viewportMarker && rect.bottom >= viewportMarker) {
        currentTarget = section.dataset.navTarget || section.id
      }
    })

    navbarlinks.forEach((navbarlink) => {
      navbarlink.classList.remove('active')
      navbarlink.removeAttribute('aria-current')
    })

    if (!currentTarget && navbarlinks.length) {
      currentTarget = 'hero'
    }

    let currentLink = navbarlinks.find((navbarlink) => navbarlink.hash === `#${currentTarget}`)

    if (currentLink) {
      currentLink.classList.add('active')
      currentLink.setAttribute('aria-current', 'location')
    }
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let target = select(el)
    if (!target) return
    let elementPos = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: elementPos,
      behavior: 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  const menuButton = select('.mobile-nav-toggle')
  const setMenuOpen = (open) => {
    document.body.classList.toggle('mobile-nav-active', open)
    menuButton.classList.toggle('bi-list', !open)
    menuButton.classList.toggle('bi-x', open)
    menuButton.setAttribute('aria-expanded', String(open))
  }
  if (menuButton) {
    menuButton.addEventListener('click', () => setMenuOpen(!document.body.classList.contains('mobile-nav-active')))
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && document.body.classList.contains('mobile-nav-active')) {
        setMenuOpen(false)
        menuButton.focus()
      }
    })
    window.matchMedia('(min-width: 992px)').addEventListener('change', () => setMenuOpen(false))
  }

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      if (menuButton) setMenuOpen(false)
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.classList.add('preloader-hidden')
      window.setTimeout(() => {
        preloader.remove()
      }, 320)
    });
  }

  /**
   * Hero type effect
   */
  const typed = select('.typed')
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items')
    typed_strings = typed_strings.split(',')
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });

})()
