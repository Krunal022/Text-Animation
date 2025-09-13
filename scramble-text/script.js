document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrambleTextPlugin);

    const scrambleElem = document.querySelector(".scramble");

    scrambleElem.addEventListener("mouseenter", () => {
        gsap.from(scrambleElem, {
            duration: .5,
            scrambleText: {
                text: "Home",
                chars: "lowerCase",
            },
        });
    });
});