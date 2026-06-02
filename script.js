const phrases = [
  "Kafka workflow events for idempotent state transitions",
  "Spring Boot APIs behind high request-per-second traffic",
  "LangGraph multi-agent pipelines in backend workflows",
  "RabbitMQ and SQS queues with bounded workers",
  "p95 and p99 latency from traces to code fixes",
  "JUnit and Mockito gates before rolling deployments",
  "AI transparency features with observable service state"
];

const typed = document.querySelector("#typed-text");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typed) return;
  const current = phrases[phraseIndex];
  typed.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    window.setTimeout(typeLoop, 42);
    return;
  }

  if (!deleting && charIndex === current.length) {
    deleting = true;
    window.setTimeout(typeLoop, 1250);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    window.setTimeout(typeLoop, 22);
    return;
  }

  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  window.setTimeout(typeLoop, 220);
}

typeLoop();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const value = Number(target.dataset.count);
    const isDecimal = String(target.dataset.count).includes(".");
    const start = performance.now();
    const duration = 1300;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = value * eased;
      target.textContent = isDecimal ? next.toFixed(2) : Math.round(next).toString();
      if (progress < 1) requestAnimationFrame(tick);
      else target.textContent = isDecimal ? value.toFixed(2) : String(value);
    }

    requestAnimationFrame(tick);
    metricObserver.unobserve(target);
  });
}, { threshold: 0.55 });

document.querySelectorAll("[data-count]").forEach((el) => metricObserver.observe(el));

const tabs = document.querySelectorAll(".filter-tabs button");
const cards = document.querySelectorAll(".project-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    cards.forEach((card) => {
      const tags = card.dataset.tags || "";
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
});

window.addEventListener("pointermove", (event) => {
  const image = document.querySelector(".hero-image");
  if (!image || window.matchMedia("(max-width: 720px)").matches) return;
  const x = 52 + (event.clientX / window.innerWidth - 0.5) * 4;
  const y = 50 + (event.clientY / window.innerHeight - 0.5) * 3;
  image.style.objectPosition = `${x}% ${y}%`;
});
