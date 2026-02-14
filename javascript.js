document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".slider-wrapper").forEach((wrapper) => {
    const slider = wrapper.querySelector(".slider");
    const btnLeft = wrapper.querySelector(".left");
    const btnRight = wrapper.querySelector(".right");

    /* ---------------- BUTTON LOGIC ---------------- */

    const scrollAmount = () => {
      const card = slider.querySelector("figure");
      const gap = parseInt(getComputedStyle(slider).gap);
      return card.offsetWidth + gap;
    };

    btnRight.addEventListener("click", () => {
      slider.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    });

    btnLeft.addEventListener("click", () => {
      slider.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    });

    /* ---------------- DUPLICATE ONCE (SAFE) ---------------- */

    if (!slider.dataset.cloned) {
      const slides = Array.from(slider.children);
      slides.forEach((slide) => {
        slider.appendChild(slide.cloneNode(true));
      });
      slider.dataset.cloned = "true";
    }

    /* ---------------- VELOCITY DRIFT ENGINE ---------------- */

    let animationFrame;
    let velocity = 0;
    let targetSpeed = 1.5; // 👈 adjust max speed here
    let isPaused = false;

    function drift() {
      if (!isPaused) {
        // Ease toward target speed
        velocity += (targetSpeed - velocity) * 0.05;

        slider.scrollLeft += velocity;

        // Seamless loop
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }

      animationFrame = requestAnimationFrame(drift);
    }

    function pause() {
      isPaused = true;
    }

    function resume() {
      isPaused = false;
    }

    wrapper.addEventListener("mouseenter", pause);
    wrapper.addEventListener("mouseleave", resume);

    drift();
  });
});
