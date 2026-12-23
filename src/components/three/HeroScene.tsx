import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Group } from "three";
import Food from "./Food";
import type { ModelKey } from "../../data/siteConfig";

const items: ModelKey[] = ["burger", "pizza", "biryani", "momos"];

function World() {
  const plate = useRef<Group>(null), spices = useRef<Group>(null);
  useFrame(({ clock }, d) => {
    if (plate.current) plate.current.rotation.y = clock.elapsedTime * 0.2 + window.scrollY * 0.004;
    plate.current?.children.slice(2).forEach((f) => (f.rotation.y += d * 0.7));
    if (spices.current) spices.current.rotation.y -= d * 0.3;
  });
  return (
    <>
      <group ref={plate}>
        <mesh position={[0, -0.35, 0]}><cylinderGeometry args={[2.7, 2.7, 0.25, 48]} /><meshStandardMaterial color="#d9a86c" /></mesh>
        <mesh position={[0, -0.18, 0]}><cylinderGeometry args={[2.4, 2.2, 0.12, 48]} /><meshStandardMaterial color="#ffffff" /></mesh>
        {items.map((m, i) => {
          const a = (i / items.length) * Math.PI * 2;
          return <group key={m} position={[Math.cos(a) * 1.35, 0.35, Math.sin(a) * 1.35]} scale={0.7}><Food model={m} /></group>;
        })}
      </group>
      <group ref={spices}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2, chili = i % 2 === 0;
          return (
            <Float key={i} speed={2} rotationIntensity={2} position={[Math.cos(a) * 3, 0.8 + (i % 3) * 0.35, Math.sin(a) * 3]}>
              <mesh scale={chili ? [1, 1, 1] : [1.6, 0.2, 0.9]}>
                {chili ? <coneGeometry args={[0.1, 0.55, 8]} /> : <icosahedronGeometry args={[0.16, 0]} />}
                <meshStandardMaterial color={chili ? "#E23744" : "#2E9E5B"} flatShading />
              </mesh>
            </Float>
          );
        })}
      </group>
      <Sparkles count={40} scale={[7, 3, 7]} position={[0, 1, 0]} size={3} color="#FF7A00" />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 4.2, 6.2], fov: 40 }}>
      <hemisphereLight args={["#ffffff", "#ffe2c2", 1.4]} />
      <directionalLight position={[4, 6, 3]} intensity={1.8} color="#fff1dd" />
      <directionalLight position={[-4, 3, -4]} intensity={0.7} color="#ffd29c" />
      <World />
    </Canvas>
  );
}
