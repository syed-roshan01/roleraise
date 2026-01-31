import React, { useEffect, useState } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number; // ms per letter
  style?: React.CSSProperties;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "", delay = 60, style }) => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let current = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      current++;
      setDisplayed(text.slice(0, current));
      if (current >= text.length) {
        clearInterval(interval);
      }
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);

  return (
    <span className={className} style={style}>
      {displayed.split("").map((char, i) => (
        <span key={i} style={{ opacity: 1, transition: "opacity 0.2s" }}>{char === " " ? "\u00A0" : char}</span>
      ))}
    </span>
  );
};

export default AnimatedText;
