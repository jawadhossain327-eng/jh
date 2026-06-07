if (count >= 100) {

clearInterval(interval);

gsap.to(".loader", {
y: "-100%",
duration: 1.5,
ease: "power4.inOut",
onComplete: () => {
document.body.style.overflow = "auto";
}
});

gsap.to(".hero-title", {
opacity: 1,
y: -40,
duration: 1.5
});

gsap.to(".hero-sub", {
opacity: 1,
y: -10,
duration: 1,
delay: .5
});

gsap.to(".hero-btn", {
opacity: 1,
y: -10,
duration: 1,
delay: .8
});

gsap.to(".hero video", {
scale: 1,
duration: 2
});

}