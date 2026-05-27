import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export const ParticlesBackground = () => {
  const particlesInit = async (engine: Engine): Promise<void> => {
    await loadSlim(engine);
  };

  return (
    <ParticlesProvider init={particlesInit}>
      <Particles
      id="tsparticles"
      className="fixed inset-0 z-[-1] pointer-events-auto"
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            onClick: { enable: true, mode: "push" },
          },
          modes: { 
            repulse: { distance: 100, duration: 0.4 },
            push: { quantity: 4 }
          },
        },
        particles: {
          color: { value: "#06b6d4" }, // Cyan
          links: { color: "#8a2be2", distance: 150, enable: true, opacity: 0.3, width: 1 },
          move: { enable: true, speed: 1.5, direction: "none", random: false, straight: false, outModes: "out" },
          number: { value: 60, density: { enable: true, width: 800, height: 800 } },
          opacity: { value: 0.5 },
          size: { value: { min: 1, max: 3 } },
        },
        detectRetina: true,
      }}
    />
    </ParticlesProvider>
  );
};
