const ANIMATION_DURATION_MS = 3000;
const INITIAL_BLUR_PX = 30;
const FINAL_BLUR_PX = 0;
const INITIAL_OPACITY = 1;
const FINAL_OPACITY = 0;

const bgElement = document.getElementById("bg-image");
const loadingTextElement = document.getElementById("loading-text");

function lerp(start, end, progress) {
  return start + (end - start) * progress;
}

function renderFrame(progress) {
  const percentage = Math.round(lerp(0, 100, progress));
  const blurValue = lerp(INITIAL_BLUR_PX, FINAL_BLUR_PX, progress);
  const opacityValue = lerp(INITIAL_OPACITY, FINAL_OPACITY, progress);

  loadingTextElement.textContent = `${percentage}%`;
  bgElement.style.filter = `blur(${blurValue.toFixed(2)}px)`;
  loadingTextElement.style.opacity = opacityValue.toFixed(2);
}

function startBlurryLoading() {
  if (!bgElement || !loadingTextElement) {
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    renderFrame(1);
    return;
  }

  let startTime = null;

  function step(timestamp) {
    if (startTime === null) {
      startTime = timestamp;
    }

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / ANIMATION_DURATION_MS, 1);

    renderFrame(progress);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

startBlurryLoading();