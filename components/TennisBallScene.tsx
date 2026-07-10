"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float } from "@react-three/drei";
import type { Group } from "three";
import { CanvasTexture, CatmullRomCurve3, SRGBColorSpace, Vector3 } from "three";
import { prefersReducedMotion } from "@/lib/utils";

const BALL_RADIUS = 1.22;

// A real tennis ball is optic yellow-green with a white seam — keep it that way
// on every colour theme (Ace / Roland Garros / Wimbledon), independent of accent.
const BALL_COLORS = {
  accent: "#D4FF3F",
  seam: "#F4F1E6",
  light: "#C4532F"
};

export default function TennisBallScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [webgl, setWebgl] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
    setWebgl(Boolean(gl));
    setStill(prefersReducedMotion());

    const host = hostRef.current;
    if (!host) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(host);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="relative h-full min-h-[320px] w-full" aria-hidden="true">
      {!webgl || !visible ? (
        <StaticBall />
      ) : (
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 38 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.6} />
          <spotLight position={[3.2, 4, 5]} intensity={28} angle={0.32} penumbra={0.65} />
          <pointLight position={[-3, -1, 2]} intensity={5} color={BALL_COLORS.light} />
          <Float
            speed={still ? 0 : 1.4}
            rotationIntensity={still ? 0 : 0.3}
            floatIntensity={still ? 0 : 0.5}
          >
            <TennisBall still={still} color={BALL_COLORS.accent} seamColor={BALL_COLORS.seam} />
          </Float>
          <ContactShadows position={[0, -1.35, 0]} opacity={0.35} blur={2.2} scale={5} />
          <Environment preset="studio" />
        </Canvas>
      )}
    </div>
  );
}

function TennisBall({ still, color, seamColor }: { still: boolean; color: string; seamColor: string }) {
  const tiltRef = useRef<Group>(null);
  const spinRef = useRef<Group>(null);
  const texture = useMemo(() => createFeltTexture(color), [color]);
  const seamCurve = useMemo(() => createSeamCurve(BALL_RADIUS), []);

  useFrame(({ pointer }, delta) => {
    const tilt = tiltRef.current;
    const spin = spinRef.current;
    if (!tilt || !spin || still) {
      return;
    }

    spin.rotation.y += delta * 0.5;
    spin.rotation.x += delta * 0.11;
    tilt.rotation.y += (pointer.x * 0.4 - tilt.rotation.y) * 0.04;
    tilt.rotation.x += (-pointer.y * 0.3 - tilt.rotation.x) * 0.04;
  });

  return (
    <group ref={tiltRef}>
      <group ref={spinRef} rotation={[0.5, 0, -0.3]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[BALL_RADIUS, 96, 96]} />
          <meshStandardMaterial
            map={texture}
            color={color}
            roughness={0.94}
            metalness={0.02}
            bumpMap={texture}
            bumpScale={0.05}
          />
        </mesh>
        <mesh castShadow>
          <tubeGeometry args={[seamCurve, 480, BALL_RADIUS * 0.028, 12, true]} />
          <meshStandardMaterial color={seamColor} roughness={0.62} metalness={0} />
        </mesh>
      </group>
    </group>
  );
}

// Classic tennis-ball seam: for any a + b = R the curve
// (a cos t + b cos 3t, a sin t - b sin 3t, 2 sqrt(ab) sin 2t) lies on the sphere of radius R.
function createSeamCurve(radius: number) {
  const a = radius * 0.8;
  const b = radius * 0.2;
  const points: Vector3[] = [];

  for (let index = 0; index < 240; index += 1) {
    const t = (index / 240) * Math.PI * 2;
    points.push(
      new Vector3(
        a * Math.cos(t) + b * Math.cos(3 * t),
        a * Math.sin(t) - b * Math.sin(3 * t),
        2 * Math.sqrt(a * b) * Math.sin(2 * t)
      )
    );
  }

  return new CatmullRomCurve3(points, true);
}

function StaticBall() {
  const seamStyle = { borderColor: "rgba(244,241,230,0.85)" };
  return (
    <div
      className="absolute left-1/2 top-1/2 h-[min(58vw,360px)] w-[min(58vw,360px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-glow"
      style={{ background: BALL_COLORS.accent }}
    >
      <span className="absolute -left-[58%] top-1/2 h-[125%] w-[125%] -translate-y-1/2 rounded-full border-[12px]" style={seamStyle} />
      <span className="absolute -right-[58%] top-1/2 h-[125%] w-[125%] -translate-y-1/2 rounded-full border-[12px]" style={seamStyle} />
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,rgba(255,255,255,.48),transparent_30%),radial-gradient(circle_at_72%_74%,rgba(0,0,0,.25),transparent_46%)]" />
    </div>
  );
}

function createFeltTexture(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");

  if (!context) {
    return null;
  }

  context.fillStyle = color;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 26000; index += 1) {
    const alpha = 0.035 + Math.random() * 0.13;
    context.fillStyle = index % 3 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    context.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1.4, 1.4);
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
