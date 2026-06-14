const loader = document.querySelector(".loader");
const loadingBar = document.querySelector(".loading-bar");
const cards = gsap.utils.toArray(".media-card");
const videoCard = document.querySelector(".video-card");
const video = videoCard.querySelector("video");

const ROTATIONS = [-12, 8, -5, 10, -9];

const getCardPositions = () => {
  const cardW = cards[0].offsetWidth;
  const gap = Math.max(cardW + 40, window.innerWidth * 0.24);
  return cards.map((_, i) => ({
    x: (i - 2) * gap,
    y: 0,
    rotate: ROTATIONS[i],
    zIndex: i === 2 ? 7 : i < 2 ? 2 + i : 9 - i,
  }));
};

const loadingLoop = gsap.to(loadingBar, {
  x: "245vw",
  duration: 1.25,
  ease: "none",
  repeat: -1,
});

gsap.set(cards, {
  x: () => -window.innerWidth * 0.95,
  y: 0,
  rotate: -26,
  transformOrigin: "50% 50%",
});

gsap.set(gsap.utils.toArray(".reveal > *"), { yPercent: 110 });

const playVideo = () => {
  const p = video.play();
  if (p) p.catch(() => {});
};

const startIntro = () => {
  playVideo();
  loadingLoop.kill();

  const layout = getCardPositions();

  gsap.set(cards, { zIndex: (i) => layout[i].zIndex });

  const intro = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onComplete: () => {
      loader.remove();
    },
  });

  intro
    .to(loadingBar, { x: "245vw", duration: 0.35 })
    .to(loader, { yPercent: -100, duration: 1.3 }, 0.2)
    .to(
      cards,
      {
        x: (i) => layout[i].x,
        rotate: (i) => layout[i].rotate,
        duration: 1.35,
        stagger: 0.08,
      },
      0.2,
    )
    .add("cardsSettled");

  intro.to(
    videoCard,
    {
      width: window.innerWidth,
      height: window.innerHeight,
      x: 0,
      y: 0,
      rotate: 0,
      duration: 1,
      ease: "power3.inOut",
      zIndex: 12,
    },
    "cardsSettled+=0.3",
  );

  const videoExpandedPos = intro.duration();

  const brands = gsap.utils.toArray(".brand .reveal > *");
  const descs = gsap.utils.toArray(".description .reveal > *");
  const contacts = gsap.utils.toArray(".contact .reveal > *");
  const navs = gsap.utils.toArray(".nav .reveal > *");

  intro
    .to(brands, {
      yPercent: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: "power3.out",
    })
    .to(
      descs,
      { yPercent: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" },
      "-=0.4",
    )
    .to(
      contacts,
      { yPercent: 0, duration: 0.75, stagger: 0.07, ease: "power3.out" },
      "-=0.5",
    )
    .to(
      navs,
      { yPercent: 0, duration: 0.72, stagger: 0.08, ease: "power3.out" },
      "-=0.7",
    );
};

window.addEventListener("load", startIntro, { once: true });
