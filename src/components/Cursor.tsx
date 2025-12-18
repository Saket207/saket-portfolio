import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let isHovering = false;

    // Direct transform setter for performance
    const setCursorPosition = (x: number, y: number) => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener("mousemove", onMouseMove);

    const loop = () => {
      if (!isHovering) {
        // Smooth follow logic with linear interpolation
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;

        cursorX += dx * 0.15; // Increased speed factor for responsiveness
        cursorY += dy * 0.15;

        setCursorPosition(cursorX, cursorY);
      }
      requestAnimationFrame(loop);
    };

    const animationFrameId = requestAnimationFrame(loop);

    // Hover effects
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const element = target.closest("[data-cursor]") as HTMLElement;

      if (element) {
        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          const rect = element.getBoundingClientRect();
          // Snap to element
          isHovering = true;
          setCursorPosition(rect.left, rect.top);
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const element = target.closest("[data-cursor]");

      if (element) {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        isHovering = false;
        // Reset position to current mouse position to prevent jumping
        cursorX = mouseX;
        cursorY = mouseY;
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
