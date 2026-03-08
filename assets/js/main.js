// Cursor halo
(() => {
  const halo = document.querySelector(".cursor-halo");
  if (!halo) return;

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  const move = (x, y) => {
    targetX = x;
    targetY = y;
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      halo.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%, -50%) scale(0.4)`;
      rafId = null;
    });
  };

  window.addEventListener("pointermove", (event) => {
    document.body.classList.add("cursor-active");
    move(event.clientX, event.clientY);
  });

  // Hover scaling for the cursor halo has been disabled for a smoother experience.
})();

// Mobile navigation
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const overlay = document.querySelector(".nav-overlay");
  if (!toggle || !overlay) return;

  const toggleNav = () => {
    document.body.classList.toggle("nav-open");
  };

  toggle.addEventListener("click", toggleNav);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      document.body.classList.remove("nav-open");
    }
  });

  overlay.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
    });
  });
})();

// Scroll reveal
(() => {
  const revealEls = document.querySelectorAll(".reveal-on-scroll, .reveal-on-scroll-stagger");
  if (!("IntersectionObserver" in window) || !revealEls.length) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

// Video cards: autoplay, loop, click-to-toggle
(() => {
  const cards = document.querySelectorAll("[data-video-card]");
  if (!cards.length) return;

  const options = {
    threshold: 0.35,
    rootMargin: "0px 0px -10% 0px",
  };

  const handleVisibility = (entries) => {
    entries.forEach((entry) => {
      const video = entry.target.querySelector("video");
      if (!video) return;
      if (entry.isIntersecting) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  };

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(handleVisibility, options);
  }

  cards.forEach((card) => {
    const video = card.querySelector("video");
    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("muted", "");
    video.setAttribute("loop", "");
    video.setAttribute("preload", "metadata");

    if (observer) observer.observe(card);

    card.addEventListener("click", () => {
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  });
})();

// Contact form – collect payload and sync to Airtable
(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const statusEl = form.querySelector("[data-form-status]");
  const CONTACT_ENDPOINT = "/api/contact";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const payload = {
      Name: formData.get("Name")?.toString().trim() || "",
      Email: formData.get("Email")?.toString().trim() || "",
      "Phone Number":
        formData.get("Phone Number")?.toString().trim() || "",
      "Company Name":
        formData.get("Company Name")?.toString().trim() || "",
      "Video Type": formData.get("Video Type") || "",
    };

    if (statusEl) {
      statusEl.textContent = "Sending your project request…";
    }

    const record = {
      fields: {
        Name: payload.Name,
        Email: payload.Email,
        "Phone Number": payload["Phone Number"] || null,
        "Company Name": payload["Company Name"],
        "Video Type": payload["Video Type"],
      },
    };

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Contact endpoint responded with ${response.status}`);
      }

      if (statusEl) {
        statusEl.textContent =
          "Thank you! Your request has been received.";
      }

      form.reset();
    } catch (error) {
      if (statusEl) {
        statusEl.textContent =
          "Something went wrong sending your request. Please try again in a moment or email us at visuocraft597@gmail.com.";
      }
    }
  });
})();

