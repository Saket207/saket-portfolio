import { useEffect, useRef } from "react";
import "./styles/About.css";
import { config } from "../config";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const avatar = avatarRef.current;
    const text = textRef.current;

    if (section && avatar && text) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 60%", // Start animation when top of section hits 60% of viewport
          end: "bottom bottom",
          scrub: false,
        },
      });

      tl.fromTo(
        avatar,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
      ).fromTo(
        text,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.5" // Overlap animations
      );
    }
  }, []);

  return (
    <div className="about-section" id="about" ref={sectionRef}>

      <div className="about-me" ref={textRef}>
        <h3 className="title">{config.about.title}</h3>
        <p className="para">{config.about.description}</p>
      </div>
    </div>
  );
};

export default About;
