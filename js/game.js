  let walk = gsap.to("#sprite img", {
    xPercent: -101 + (100/23), 
    ease: `steps(22)`,           
    duration: 1.5,
    repeat: -1,
  });

let tl = gsap.timeline();
tl
  .set("#sprite", {x: "-10vw"})
  .to("#sprite", {
    x: "80vw", 
    duration: 5, 
    ease: "sine.out",
  })
  .set("#sprite", {scaleX: -1})
  .to("#sprite", {
    x: "-10vw", 
    duration: 5, 
    ease: "sine.in",
  })
  
 GSDevTools.create();
