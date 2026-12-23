import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group } from "three";

const Box = ({ s, p, c }: { s: [number, number, number]; p: [number, number, number]; c: string }) => (
  <mesh position={p}><boxGeometry args={s} /><meshStandardMaterial color={c} /></mesh>
);

function Model({ kind }: { kind: "table" | "order" }) {
  const g = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!g.current) return;
    g.current.scale.setScalar(Math.min(1, t * 1.5));
    if (kind === "table") g.current.rotation.y = Math.sin(t) * 0.4;
    else g.current.position.set(Math.sin(t * 1.5) * 0.5, Math.abs(Math.sin(t * 8)) * 0.05, 0);
  });
  return (
    <group ref={g}>
      {kind === "table" ? <>
        <mesh><cylinderGeometry args={[1, 0.85, 0.15, 40]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.72, 0.03, 8, 40]} /><meshStandardMaterial color="#C99A3E" /></mesh>
        <Box s={[0.09, 0.06, 1.5]} p={[-1.35, 0, 0]} c="#C99A3E" /><Box s={[0.3, 0.06, 0.4]} p={[-1.35, 0, -0.75]} c="#C99A3E" />
        <Box s={[0.16, 0.06, 1.7]} p={[1.35, 0, 0]} c="#C99A3E" />
      </> : <>
        <Box s={[1.6, 0.3, 0.6]} p={[0, 0, 0]} c="#E23744" /><Box s={[0.8, 0.8, 0.8]} p={[-0.45, 0.6, 0]} c="#FF7A00" />
        <Box s={[0.15, 0.9, 0.15]} p={[0.7, 0.5, 0]} c="#4A4038" /><Box s={[0.15, 0.1, 0.8]} p={[0.7, 0.95, 0]} c="#4A4038" />
        {[-0.6, 0.65].map((x) => <mesh key={x} position={[x, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.2, 20]} /><meshStandardMaterial color="#1A1410" /></mesh>)}
      </>}
    </group>
  );
}

export default function SuccessScene({ kind }: { kind: "table" | "order" }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.6, 3.8], fov: 42 }}>
      <hemisphereLight args={["#ffffff", "#ffe2c2", 1.5]} /><directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Model kind={kind} />
    </Canvas>
  );
}
