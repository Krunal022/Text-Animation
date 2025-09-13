// use a script tag or an external JS file
document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(SplitText)
    let split = new SplitText(".split", {
        type: "lines,words,chars"
    }, {
        mask: true,
    });
    
    gsap.from(split.chars, {
        repeat: -1,
        duration: 1,
        opacity: 0,
        y: 30,
        stagger: 0.03,
        ease: "power2.out"
    });
});

