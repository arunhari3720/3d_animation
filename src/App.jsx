
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (!section || !video) return;

    let ctx;

    const setupAnimation = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return;

      // Start from the first frame
      video.pause();
      video.currentTime = 0;

      ctx = gsap.context(() => {
        gsap.to(video, {
          currentTime: video.duration,
          ease: "none",

          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=2600",
            scrub: 0.5,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, section);

      ScrollTrigger.refresh();
    };

    if (video.readyState >= 1) {
      setupAnimation();
    } else {
      video.addEventListener("loadedmetadata", setupAnimation);
    }

    return () => {
      video.removeEventListener("loadedmetadata", setupAnimation);
      ctx?.revert();
    };
  }, []);

  return (
    <main>
      {/* Scroll controlled video intro */}
      <section className="video-section" ref={sectionRef}>
        <video
          ref={videoRef}
          className="intro-video"
          src="/Untitled video.mp4"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        />

        <div className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line" />
          <span>↓</span>
        </div>
      </section>

      {/* Next section after video */}
      <section className="product-section">
        <div className="product-content">
          <span className="section-label">
            ARASI HERBALS · SHIKAKAI COLLECTION
          </span>

          <h1>
            Nature's Care.
            <br />
            <span>Healthy Hair.</span>
          </h1>

          <p>
            Experience the traditional goodness of Shikakai
            herbs with ARASI Herbal Hair Wash.
          </p>

          <a href="#product" className="explore-button">
            EXPLORE PRODUCT ↗
          </a>
        </div>
      </section>

      <section className="details-section" id="product">
        <span>THE POWER OF NATURE</span>
        <h2>Making Herbal a Habit.</h2>
      </section>
    </main>
  );
}

export default App;
