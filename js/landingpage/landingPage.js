import { responsiveNavbar } from "./navbar.js";
import { logoJump } from "./logoJump.js";
import { parallaxScroll } from "./parallaxScroll.js";
import { ctaButton } from "./ctaButton.js";
import { videoTitle } from "./typewriterAnimation.js";
import { characterSlider } from "./characterSlider.js";
import { presentWorlds } from "./worldAnimation.js";
import { testimonials } from "./dynamicTestimonials.js";
import { showSocials } from "./socialMedia.js";
import openLevel from "./levelLinker.js";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

// JS to make navbar responsive - hamburger for mobile, normal menu for web
responsiveNavbar();

// gsap animation 1 - logo Jump from above
logoJump();

// gsap animation 2 - parallax scroll for 3d effect - clouds, mountains
parallaxScroll();

// gsap animation 3 - call to action button magnet 
ctaButton();

// gsap animation 4 - video title typewriter effect
videoTitle();

// gsap animation 5 - character slider with a little 3d effect
characterSlider();

// gsap animation 6 - worlds, showed from left or right
presentWorlds();

// dynamic testimonials, loaded fromm array
testimonials();

// animation 7 - floating social media icons
showSocials();

// world switcher logic for level buttons
openLevel();