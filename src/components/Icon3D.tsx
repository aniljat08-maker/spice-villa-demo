import { lazy } from "react";
import Safe3D from "./three/Safe3D";
import { use3D } from "../lib/use3D";

const Scene = lazy(() => import("./three/SuccessScene"));

export default function Icon3D({ kind }: { kind: "table" | "order" }) {
  const show = use3D();
  const flat = <div className="grid h-full place-items-center text-6xl">{kind === "table" ? "🍽️" : "🛵"}</div>;
  return <div aria-hidden className="mx-auto h-40 w-full max-w-xs">{show ? <Safe3D fallback={flat}><Scene kind={kind} /></Safe3D> : flat}</div>;
}
