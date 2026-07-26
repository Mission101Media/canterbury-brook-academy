"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/school-life/hero-community.jpg",
    alt: "Canterbury Brook students gathered together outside the school",
    label: "One school, one connected community",
  },
  {
    image: "/images/school-life/hero-playful.jpg",
    alt: "Young Canterbury Brook students having fun together in dance class",
    label: "Joy belongs in every school day",
  },
  {
    image: "/images/school-life/hero-gathering.jpg",
    alt: "Canterbury Brook students spending time together outdoors",
    label: "Friendships that cross every grade",
  },
  {
    image: "/images/school-life/hero-campus.jpg",
    alt: "The Canterbury Brook Academy campus in Newburgh",
    label: "A historic campus with a creative spirit",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      3500,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  return (
    <div
      className="hero-visual"
      role="region"
      aria-roledescription="carousel"
      aria-label="Life at Canterbury Brook"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-slides" aria-live="polite">
        {slides.map((slide, index) => (
          <figure
            className={`hero-slide ${index === active ? "is-active" : ""}`}
            key={slide.image}
            aria-hidden={index !== active}
          >
            <img src={slide.image} alt={index === active ? slide.alt : ""} />
            <figcaption>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {slide.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="hero-carousel-controls">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Show previous image"
        >
          ←
        </button>
        <div className="hero-dots" aria-label="Choose an image">
          {slides.map((slide, index) => (
            <button
              type="button"
              className={index === active ? "is-active" : ""}
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: ${slide.label}`}
              aria-current={index === active ? "true" : undefined}
              key={slide.image}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Show next image"
        >
          →
        </button>
      </div>

      <div className="hero-badge">
        <span>Focus</span>
        <i>·</i>
        <span>Kindness</span>
        <i>·</i>
        <span>Creativity</span>
      </div>
    </div>
  );
}
