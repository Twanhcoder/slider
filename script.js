const carousel = document.querySelector(".carousel");
const slides = document.querySelectorAll(".slide");
const controls = document.querySelectorAll(".control");


let i = 0,
  j = 1,
  intervalId;

// Auto-rotate function
const intervalFn = () => {
  intervalId = setInterval(() => {
    i++;
    j++;
    if (j > slides.length) j = 1;
    carousel.style.rotate = `-${i * 90}deg`;

    // Update slides
    document.querySelector(".slide.active").classList.remove("active");
    const activeSlide = document.querySelector(`.slide:nth-child(${j})`);
    activeSlide.classList.add("active");

    // Update controls
    document.querySelector(".control.active").classList.remove("active");
    const activeControl = document.querySelector(`.control:nth-child(${j})`);
    activeControl.classList.add("active");
  }, 4000);
};


intervalFn();
 

// Manual click control
controls.forEach((control) => {
  control.addEventListener("click", () => {
    clearInterval(intervalId);

    const index = Number(control.dataset.index);
    carousel.style.rotate = `-${(index - 1) * 90}deg`;

    // Update slides
    document.querySelector(".slide.active").classList.remove("active");
    const activeSlide = document.querySelector(`.slide:nth-child(${index})`);
    activeSlide.classList.add("active");

    // Update controls
    document.querySelector(".control.active").classList.remove("active");
    control.classList.add("active");

    i = index - 1;
    j = index;
  });
});

// Pause/Resume on hover
carousel.addEventListener("mouseenter", () => {
  clearInterval(intervalId);
  console.log("Pause");
});

carousel.addEventListener("mouseleave", () => {
  intervalFn();
  console.log("Play");
});