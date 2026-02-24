import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { useCallback } from "react";

const AnimatedBackground = () => {
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      init={particlesInit}
      options={{
        fullScreen: false,
        particles: {
          number: { value: 70 },
          size: { value: 2 },
          move: { enable: true, speed: 1 },
          links: {
            enable: true,
            color: "#a855f7",
            distance: 150,
          },
        },
      }}
      className="fixed inset-0 -z-10"
    />
  );
};

export default AnimatedBackground;