import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const themeColor = "#235de5";

const HeroParticles = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles-hero"
      init={particlesInit}
      options={{
        fullScreen: false,
        background: {
          color: { value: "#fff" },
        },
        fpsLimit: 60,
        particles: {
          number: { value: 60, density: { enable: true, area: 800 } },
          color: { value: themeColor },
          shape: { type: "circle" },
          opacity: { value: 0.2 },
          size: { value: { min: 2, max: 5 } },
          move: {
            enable: true,
            speed: 1.5,
            direction: "none",
            random: false,
            straight: false,
            outModes: { default: "out" },
          },
          links: {
            enable: true,
            color: themeColor,
            opacity: 0.15,
            width: 1,
            distance: 120,
          },
        },
        detectRetina: true,
      }}
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
    />
  );
};

export default HeroParticles;
