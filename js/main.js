/* ---------- IMAGE SLIDER ---------- */
const images = [
    "assets/images/product-main.png",
    "assets/images/thumb-1.jpg",
    "assets/images/thumb-2.jpg",
    "assets/images/thumb-3.jpg"
  ];
  
  let currentIndex = 0;
  const mainImage = document.getElementById("mainImage");
  const dots = document.querySelectorAll(".dots span");
  
  function setImage(index) {
    currentIndex = index;
    mainImage.src = images[index];
    dots.forEach(d => d.classList.remove("active"));
    dots[index].classList.add("active");
  }
  
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    setImage(currentIndex);
  }
  
  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    setImage(currentIndex);
  }
  
  /* ---------- ACCORDION ---------- */
  document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const open = item.classList.contains("active");
  
      document.querySelectorAll(".accordion-item").forEach(i => {
        i.classList.remove("active");
        const span = i.querySelector("span");
        if (span) span.textContent = "+";
      });
  
      if (!open) {
        item.classList.add("active");
        header.querySelector("span").textContent = "−";
      }
    });
  });
  
  /* ---------- COUNT UP ---------- */
  const counters = document.querySelectorAll(".stat h3");
  
  counters.forEach(counter => {
    const update = () => {
      const target = +counter.dataset.target;
      const current = +counter.innerText.replace('%','');
      const increment = target / 50;
  
      if (current < target) {
        counter.innerText = `${Math.ceil(current + increment)}%`;
        setTimeout(update, 30);
      } else {
        counter.innerText = `${target}%`;
      }
    };
    update();
  });
  