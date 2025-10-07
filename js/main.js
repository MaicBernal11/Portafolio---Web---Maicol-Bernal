document.addEventListener("DOMContentLoaded", () => {
  const skillsSection = document.querySelector("#skills");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateSkills();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(skillsSection);
});

function animateSkills() {
  document.querySelectorAll(".skill").forEach(skill => {
    const percent = skill.getAttribute("data-percent");
    const circle = skill.querySelector(".outer-circle");
    const text = skill.querySelector(".percentage");
    let current = 0;

    const interval = setInterval(() => {
      if (current >= percent) {
        clearInterval(interval);
      } else {
        current++;
        text.textContent = current + "%";
        circle.style.background = `conic-gradient(#2EB2D3 ${current * 3.6}deg, #eee 0deg)`;
      }
    }, 20);
  });
}
