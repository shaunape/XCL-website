// SCROLL REVEAL
const aboutSection = document.getElementById("about");

window.addEventListener("scroll", () => {
    const revealPoint = window.innerHeight / 1.3;
    const sectionTop = aboutSection.getBoundingClientRect().top;
    if (sectionTop < revealPoint) {
        aboutSection.classList.add("reveal");
    }
});





/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* PARALLAX HERO */
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".parallax");
  hero.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});

/* TILT EFFECT */
document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -10;
    const rotateY = (x / rect.width - 0.5) * 10;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});