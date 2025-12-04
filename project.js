gsap.registerPlugin(ScrollTrigger);

const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

heroTimeline
  .from(".site-nav", { y: -40, opacity: 0, duration: 0.8 })
  .from(
    ".hero-inner > *",
    { y: 40, opacity: 0, duration: 0.8, stagger: 0.15 },
    "-=0.3"
  );

gsap.utils.toArray("[data-animate]").forEach((section, index) => {
  gsap.from(section, {
    opacity: 0,
    y: 40,
    duration: 0.9,
    delay: index * 0.03,
    ease: "power2.out",
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
});