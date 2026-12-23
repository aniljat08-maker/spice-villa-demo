import { useGLTF } from "@react-three/drei";
import type { ModelKey } from "../../data/siteConfig";

type V = [number, number, number];
const Mat = ({ c }: { c: string }) => <meshStandardMaterial color={c} flatShading roughness={0.7} />;
const Cyl = ({ a, y = 0, c }: { a: [number, number, number, number]; y?: number; c: string }) => (
  <mesh position={[0, y, 0]}><cylinderGeometry args={a} /><Mat c={c} /></mesh>
);
const Ball = ({ at, r, c, s = [1, 1, 1] }: { at: V; r: number; c: string; s?: V }) => (
  <mesh position={at} scale={s}><icosahedronGeometry args={[r, 1]} /><Mat c={c} /></mesh>
);
const ring = (n: number, radius: number, y: number): V[] =>
  Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * radius, y, Math.sin((i / n) * Math.PI * 2) * radius]);

function Glb({ path }: { path: string }) {
  const { scene } = useGLTF(path, false);
  return <primitive object={scene.clone()} />;
}

export default function Food({ model, glb }: { model: ModelKey; glb?: string }) {
  if (glb) return <Glb path={glb} />;
  switch (model) {
    case "burger": return <group>
      <Cyl a={[0.8, 0.75, 0.25, 20]} y={-0.4} c="#d99a4e" /><Cyl a={[0.85, 0.85, 0.22, 14]} y={-0.16} c="#6b3a22" />
      <Cyl a={[0.92, 0.92, 0.08, 4]} y={0} c="#ffc53d" /><Cyl a={[0.9, 0.9, 0.09, 9]} y={0.09} c="#5cb85c" />
      <Ball at={[0, 0.13, 0]} r={0.8} c="#e0a050" s={[1, 0.6, 1]} /></group>;
    case "pizza": return <group>
      <Cyl a={[1, 1, 0.14, 28]} c="#d99a4e" /><Cyl a={[0.86, 0.86, 0.05, 28]} y={0.09} c="#ffd25e" />
      {ring(7, 0.55, 0.13).map((p, i) => <Ball key={i} at={p} r={0.14} c="#d63a2f" s={[1, 0.25, 1]} />)}</group>;
    case "biryani": return <group>
      <Cyl a={[0.95, 0.55, 0.55, 24]} y={-0.2} c="#b86b3c" /><Ball at={[0, 0.07, 0]} r={0.85} c="#f2b63c" s={[1, 0.45, 1]} />
      {ring(8, 0.5, 0.36).map((p, i) => <Ball key={i} at={p} r={0.11} c={i % 2 ? "#2E9E5B" : "#a8431f"} />)}</group>;
    case "momos": return <group>
      <Cyl a={[1, 1, 0.12, 24]} y={-0.3} c="#c98d52" />
      {ring(5, 0.55, -0.02).map((p, i) => <group key={i} position={p}>
        <Ball at={[0, 0, 0]} r={0.32} c="#fff1d6" s={[1, 0.75, 1]} /><Ball at={[0, 0.24, 0]} r={0.09} c="#f5dfb8" /></group>)}
      <Cyl a={[0.22, 0.18, 0.2, 14]} y={-0.14} c="#E23744" /></group>;
    case "drink": return <group>
      <Cyl a={[0.55, 0.42, 1.3, 20]} c="#ffd9a0" /><Cyl a={[0.57, 0.57, 0.08, 20]} y={0.68} c="#ffffff" />
      <mesh position={[0.15, 0.95, 0]} rotation={[0, 0, -0.25]}><cylinderGeometry args={[0.05, 0.05, 0.8, 8]} /><Mat c="#E23744" /></mesh></group>;
    default: return <group>
      <Cyl a={[0.9, 0.5, 0.4, 24]} y={-0.3} c="#f4f1ec" />
      <Ball at={[-0.34, 0.1, 0]} r={0.38} c="#8a3f1d" /><Ball at={[0.34, 0.1, 0.1]} r={0.38} c="#9b4a22" />
      <Ball at={[0, 0.45, 0]} r={0.08} c="#2E9E5B" /></group>;
  }
}
