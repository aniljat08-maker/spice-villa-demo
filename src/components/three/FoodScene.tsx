import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group } from "three";
import Food from "./Food";
import type { ModelKey } from "../../data/siteConfig";

function Spin({ active, model, glb }: { active: boolean; model: ModelKey; glb?: string }) {
  const g = useRef<Group>(null);
  useFrame((_, d) => { if (active && g.current) g.current.rotation.y += d * 1.5; });
  return <group ref={g}><Food model={model} glb={glb} /></group>;
}

export default function FoodScene(p: { active: boolean; model: ModelKey; glb?: string }) {
  return (
    <Canvas frameloop={p.active ? "always" : "demand"} dpr={[1, 1.5]} camera={{ position: [0, 2.2, 3.4], fov: 40 }}>
      <hemisphereLight args={["#ffffff", "#ffe2c2", 1.5]} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Spin {...p} />
    </Canvas>
  );
}
