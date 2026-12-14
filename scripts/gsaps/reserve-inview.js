// const reserve = document.querySelector(".reserve");

// ScrollTrigger.create({
//   trigger: ".about__scene",
//   start: "top top",

//   onEnter: () => reserve.classList.add("inview"),
//   onLeaveBack: () => reserve.classList.remove("inview"),
//   onRefresh: (self) => {
//     reserve.classList.toggle("inview", self.scroll() >= self.start);
//   },
// });


// ScrollTrigger.create({
//   trigger: ".about__scene",
//   start: "top top",
//   toggleClass: {
//     targets: ".reserve",
//     className: "inview",
//   },
// });

const reserve = document.querySelector(".reserve");
const menu = document.querySelector(".menu");
const career = document.querySelector(".career");

let trigger;

if (menu) {
  // menuが存在するとき
  trigger = menu;
} else if (career) {
  // careerが存在するとき
  trigger = career;
}

ScrollTrigger.create({
  trigger: trigger,
  start: "top top",

  onUpdate: (self) => {
    reserve.classList.toggle("inview", self.progress > 0);
  },

  onRefresh: (self) => {
    reserve.classList.toggle("inview", self.scroll() >= self.start);
  },
});