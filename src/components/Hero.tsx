"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Laptop } from "./HeroLaptop";
import { HoverBorderGradientDemo } from "./Aboutbutton";
function Hero() {
  return (
    <section className="pt-20 max-w-7xl mx-auto">
  <div className="w-full flex flex-col md:flex-row ">
    
    <div className="w-full md:w-1/2 flex items-center px-4 md:px-8">
      <div className="space-y-4">
        <p className="text-3xl">
          Hi, I'm Syndroy 👋
        </p>
        <h2 className="text-5xl font-bold mb-4">
          Full-Stack Developer
        </h2>
        <p>
          I build modern, scalable web applications.
        </p>
        <HoverBorderGradientDemo />
      </div>
    </div>

    <div className="w-full md:w-1/2 h-90">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={2.5} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} />
        <OrbitControls enableZoom />
        <Laptop
          scale={[1.3, 1.3, 1.3]}
          position={[0, -0.8, 1]}
          rotation={[0.3, -1, 0]}
        />
      </Canvas>
    </div>

  </div>
</section>

  );
}

export default Hero;
