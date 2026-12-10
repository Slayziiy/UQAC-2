import gsap from 'gsap';

const bubblesContainer = document.querySelector(".bulles-container");
if (!bubblesContainer) {
  throw new Error('Missing ".bulles-container" element');
}

const bubbles = [
  { left: 4, size: 2.2, opacity: 0.38, blur: 0.8, start: 0, duration: 1.3, travel: 125 },
  { left: 10, size: 6.4, opacity: 0.78, blur: 0, start: 0.2, duration: 1.05, travel: 145 },
  { left: 16, size: 1.6, opacity: 0.32, blur: 1, start: 0.45, duration: 1.4, travel: 115 },
  { left: 22, size: 3.8, opacity: 0.58, blur: 0.4, start: 0.05, duration: 0.95, travel: 135 },
  { left: 28, size: 7.2, opacity: 0.72, blur: 0, start: 0.55, duration: 1.25, travel: 150 },
  { left: 34, size: 2.5, opacity: 0.4, blur: 0.8, start: 0.25, duration: 1.5, travel: 120 },
  { left: 40, size: 5.2, opacity: 0.7, blur: 0.1, start: 0.1, duration: 1.15, travel: 140 },
  { left: 46, size: 1.8, opacity: 0.34, blur: 1, start: 0.65, duration: 1.3, travel: 118 },
  { left: 52, size: 6.8, opacity: 0.76, blur: 0, start: 0.35, duration: 1.4, travel: 148 },
  { left: 58, size: 3.1, opacity: 0.48, blur: 0.6, start: 0, duration: 1.05, travel: 128 },
  { left: 64, size: 2, opacity: 0.36, blur: 0.9, start: 0.5, duration: 1.55, travel: 116 },
  { left: 70, size: 5.8, opacity: 0.72, blur: 0.1, start: 0.15, duration: 1.2, travel: 142 },
  { left: 76, size: 3.5, opacity: 0.55, blur: 0.5, start: 0.4, duration: 0.9, travel: 132 },
  { left: 82, size: 7.5, opacity: 0.68, blur: 0, start: 0.6, duration: 1.35, travel: 152 },
  { left: 88, size: 2.4, opacity: 0.4, blur: 0.8, start: 0.1, duration: 1.45, travel: 122 },
  { left: 94, size: 4.4, opacity: 0.62, blur: 0.3, start: 0.3, duration: 1.1, travel: 138 },
  { left: 13, size: 4.8, opacity: 0.62, blur: 0.2, start: 0.75, duration: 1.25, travel: 136 },
  { left: 37, size: 3.3, opacity: 0.5, blur: 0.5, start: 0.7, duration: 0.95, travel: 130 },
  { left: 61, size: 7, opacity: 0.74, blur: 0, start: 0.8, duration: 1.3, travel: 150 },
  { left: 85, size: 1.7, opacity: 0.3, blur: 1, start: 0.9, duration: 1.4, travel: 114 },
];

bubbles.forEach((bubbleSettings) => {
  const bubble = document.createElement("img");
  bubble.src = new URL('./img/bibule.svg', import.meta.url).href;
  bubble.alt = "";
  bubble.className = "bulle";
  bubble.setAttribute("aria-hidden", "true");
  bubble.style.setProperty("--left", `${bubbleSettings.left}%`);
  bubble.style.setProperty("--size", `${bubbleSettings.size}vw`);
  bubble.style.setProperty("--opacity", bubbleSettings.opacity);
  bubble.style.setProperty("--blur", `${bubbleSettings.blur}px`);
  bubblesContainer.appendChild(bubble);

 
  gsap.to(bubble, {
    y: `-${bubbleSettings.travel}vh`,
    ease: "none",
    duration: bubbleSettings.duration * 4,
    repeat: -1,                           
    delay: bubbleSettings.start * 3,      
  });
});