import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent >= 100) {
      // Instant transition once 100% is reached
      setLoaded(true);
      setIsLoaded(true);
    }
  }, [percent]);

  useEffect(() => {
    if (isLoaded) {
      // Preload utils immediately
      import("./utils/initialFX").then((module) => {
        setClicked(true);
        // Minimal delay for visual continuity, then close
        setTimeout(() => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        }, 300); // Reduced from 900ms to 300ms for snappiness
      });
    }
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> A Creative Developer</span> <span>A Creative Designer</span>
            <span> A Creative Developer</span> <span>A Creative Designer</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  // Faster initial load simulation
  let interval = setInterval(() => {
    if (percent <= 70) {
      // Jump faster in the beginning
      let rand = Math.round(Math.random() * 15);
      percent = Math.min(percent + rand, 70);
      setLoading(percent);
    } else {
      clearInterval(interval);
      // Fast finish for the last chunk
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random() * 5);
        setLoading(percent);
        if (percent >= 98) {
          clearInterval(interval);
        }
      }, 50); // Reduced from 2000ms to 50ms
    }
  }, 30); // Reduced from 100ms to 30ms

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      // Ultra-fast finish when actual assets are loaded
      interval = setInterval(() => {
        if (percent < 100) {
          percent += 5; // Large increments to finish fast
          setLoading(Math.min(percent, 100));
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 10);
    });
  }
  return { loaded, percent, clear };
};
