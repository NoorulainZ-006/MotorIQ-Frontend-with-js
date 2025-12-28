// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.querySelector(".mobile-toggle")
  const nav = document.querySelector("nav")
  const header = document.querySelector(".header")

  // Mobile menu functionality
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      nav.classList.toggle("open")
      mobileToggle.textContent = nav.classList.contains("open") ? "✕" : "☰"
    })

    // Close menu when clicking on a nav link
    const navLinks = document.querySelectorAll("nav a")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open")
        mobileToggle.textContent = "☰"
      })
    })
  }

  // Header scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }
  })

  // Contact form handling
  const contactForm = document.getElementById("contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = contactForm.querySelector('input[name="name"]').value.trim()
      const email = contactForm.querySelector('input[name="email"]').value.trim()
      const subject = contactForm.querySelector('input[name="subject"]').value.trim()
      const message = contactForm.querySelector('textarea[name="message"]').value.trim()

      if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.")
        return
      }

      // Success message (in production, this would send to backend)
      alert("Thank you for contacting us! We will get back to you soon.")
      contactForm.reset()
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add intersection observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements with animation class
  document.querySelectorAll(".info-card, .car-card, .review-box").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})

// Keyboard accessibility for modal
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const modal = document.getElementById("carModal")
    if (modal && modal.classList.contains("active")) {
      // Declare the closeCarModal function here or import it
      const closeCarModal = () => {
        modal.classList.remove("active")
      }
      closeCarModal()
    }
  }
})
