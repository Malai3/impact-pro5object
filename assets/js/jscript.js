
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navmenu");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // mobile dropdown open/close
  document.querySelectorAll(".navmenu .dropdown > a").forEach(link=>{
    link.addEventListener("click", (e)=>{
      if(window.innerWidth <= 767){
        e.preventDefault();
        link.parentElement.classList.toggle("open");
      }
    });
  });








  //  client section
 
 document.addEventListener("DOMContentLoaded", () => {
      const viewport = document.getElementById("sliderViewport");
      const track = document.getElementById("sliderTrack");

      if (!viewport || !track) return;

      // 1) Clone slides until track is wide enough for smooth loop
      const GAP = 50; // must match CSS gap (desktop)
      const originals = Array.from(track.children);
      if (!originals.length) return;

      let safety = 0;
      while (track.scrollWidth < viewport.clientWidth * 2.5 && safety < 30) {
        originals.forEach(slide => track.appendChild(slide.cloneNode(true)));
        safety++;
      }

      // 2) Measure one "loop length" = width of original set
      const originalCount = originals.length;

      function measureLoopLength() {
        let w = 0;
        for (let i = 0; i < originalCount; i++) {
          const el = track.children[i];
          if (!el) break;
          w += el.getBoundingClientRect().width;
          if (i !== originalCount - 1) w += GAP;
        }
        return w;
      }

      let loopLen = measureLoopLength();
      if (!loopLen) loopLen = track.scrollWidth / 2;

      // 3) Animate
      let offset = 0;
      let speed = 0.6; // px per frame
      let paused = false;

      function animate() {
        if (!paused) {
          offset += speed;

          // when moved one full set, reset (seamless)
          if (offset >= loopLen) offset = 0;

          track.style.transform = `translateX(-${offset}px)`;
        }
        requestAnimationFrame(animate);
      }

      viewport.addEventListener("mouseenter", () => paused = true);
      viewport.addEventListener("mouseleave", () => paused = false);

      // Optional: pause on touch (mobile tap)
      viewport.addEventListener("touchstart", () => paused = true, { passive: true });
      viewport.addEventListener("touchend", () => paused = false, { passive: true });

      animate();

      // Recalculate on resize (responsive)
      window.addEventListener("resize", () => {
        loopLen = measureLoopLength() || (track.scrollWidth / 2);
        offset = 0;
        track.style.transform = "translateX(0px)";
      });
    });