import React from 'react';
import { clamp, detNoise, mix } from '../../components/ThreeHelpers';

export type KalorMode =
  | 'spoons'
  | 'hotcold'
  | 'conduction'
  | 'convection'
  | 'radiation'
  | 'math'
  | 'phase'
  | 'quiz';

export interface KalorInstrumentsProps {
  mode: KalorMode;
  level?: number;
  xray?: number;
  phase?: number;
  seconds?: number;
}

function HeatArrow({ x, y, z, color, opacity, dir = 'up' }: { x: number; y: number; z: number; color: string; opacity: number; dir?: 'up' | 'right' }) {
  return (
    <group position={[x, y, z]} rotation={[0, 0, dir === 'right' ? -Math.PI / 2 : 0]}>
      <mesh>
        <coneGeometry args={[0.09, 0.22, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.22, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function RisingParticles({ x, count, color, speed, seconds, y0, y1, spread }: { x: number; count: number; color: string; speed: number; seconds: number; y0: number; y1: number; spread: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const ph = (seconds * speed + detNoise(i * 7 + 3)) % 1;
        const y = mix(y0, y1, ph);
        const dx = (detNoise(i * 13 + 1) - 0.5) * spread;
        return (
          <mesh key={i} position={[x + dx, y, 0.15]}>
            <sphereGeometry args={[0.055 + detNoise(i) * 0.03, 10, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} transparent opacity={0.35 + ph * 0.6} />
          </mesh>
        );
      })}
    </>
  );
}

function GlassOfWater({ x, waterColor, label }: { x: number; waterColor: string; label?: string }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.28, 1.6]} />
        <meshStandardMaterial color="#1E293B" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.5, 1.5, 24]} />
        <meshStandardMaterial color="#E0F2FE" transparent opacity={0.32} roughness={0.12} metalness={0.05} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.55, 0.48, 1.1, 24]} />
        <meshStandardMaterial color={waterColor} emissive={waterColor} emissiveIntensity={0.35} roughness={0.15} transparent opacity={0.9} />
      </mesh>
      {label && (
        <mesh position={[0, 1.85, 0]}>
          <sphereGeometry args={[0.12, 12, 10]} />
          <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={1.0} />
        </mesh>
      )}
    </group>
  );
}

export const KalorInstruments3D: React.FC<KalorInstrumentsProps> = ({ mode, level = 0.5, xray = 0, phase = 0, seconds = 0 }) => {
  const lv = clamp(level);
  const ph = clamp(phase);
  const xr = clamp(xray);

  if (mode === 'spoons') {
    return (
      <group>
        <GlassOfWater x={-1.15} waterColor="#F97316" />
        <GlassOfWater x={1.15} waterColor="#F97316" />
        {/* Sendok logam kiri: batang + mangkuk sendok, panas merambat cepat */}
        <group position={[-1.15, 0, 0]} rotation={[0, 0, 0.22]}>
          <mesh position={[0, 2.15, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.07, 1.9, 12]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.2} metalness={0.9} emissive="#F97316" emissiveIntensity={0.25 + lv * 0.5} />
          </mesh>
          <mesh position={[0, 1.15, 0]} scale={[1, 1.4, 0.4]}>
            <sphereGeometry args={[0.22, 16, 12]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.2} metalness={0.9} emissive="#F97316" emissiveIntensity={0.4} />
          </mesh>
        </group>
        {/* Gagang kayu kanan: panas merambat lambat */}
        <group position={[1.15, 0, 0]} rotation={[0, 0, -0.22]}>
          <mesh position={[0, 2.15, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 1.9, 12]} />
            <meshStandardMaterial color="#8B5E3C" roughness={0.8} metalness={0.05} />
          </mesh>
          <mesh position={[0, 1.15, 0]} scale={[1, 1.4, 0.4]}>
            <sphereGeometry args={[0.24, 16, 12]} />
            <meshStandardMaterial color="#8B5E3C" roughness={0.8} />
          </mesh>
        </group>
        <RisingParticles x={-1.15} count={7} color="#F97316" speed={0.9} seconds={seconds} y0={1.6} y1={3.4} spread={0.3} />
        <RisingParticles x={1.15} count={2} color="#38BDF8" speed={0.25} seconds={seconds} y0={1.6} y1={2.6} spread={0.3} />
      </group>
    );
  }

  if (mode === 'hotcold') {
    return (
      <group>
        <mesh position={[-0.95, 1.5, 0]} castShadow>
          <boxGeometry args={[1.15, 1.15, 0.9]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0.95, 1.5, 0]} castShadow>
          <boxGeometry args={[1.15, 1.15, 0.9]} />
          <meshStandardMaterial color="#0EA5E9" emissive="#0284C7" emissiveIntensity={0.5} roughness={0.4} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const p = (seconds * 0.45 + i / 3) % 1;
          return <HeatArrow key={i} x={mix(-0.45, 0.45, p)} y={1.5} z={0.55} color="#FACC15" opacity={0.5 + p * 0.5} dir="right" />;
        })}
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.28, 1.4]} />
          <meshStandardMaterial color="#1E293B" roughness={0.6} metalness={0.4} />
        </mesh>
      </group>
    );
  }

  if (mode === 'conduction') {
    return (
      <group>
        <mesh position={[0, 1.6, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 3.0, 22]} />
          <meshStandardMaterial color="#94A3B8" roughness={0.25} metalness={0.85} emissive="#F97316" emissiveIntensity={0.15 + ph * 0.4} />
        </mesh>
        {Array.from({ length: 9 }, (_, i) => {
          const x = mix(-1.35, 1.35, i / 8);
          const jig = Math.sin(seconds * 6 + i * 1.3) * 0.05 * (1 - i / 12);
          const hot = clamp(1 - i / 8);
          return (
            <mesh key={i} position={[x, 1.6 + jig, 0.3]}>
              <sphereGeometry args={[0.13, 12, 10]} />
              <meshStandardMaterial color={hot > 0.5 ? '#F97316' : '#38BDF8'} emissive={hot > 0.5 ? '#EA580C' : '#0284C7'} emissiveIntensity={0.9} />
            </mesh>
          );
        })}
        <mesh position={[-1.65, 1.6, 0]}>
          <sphereGeometry args={[0.38, 18, 14]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={1.2} />
        </mesh>
      </group>
    );
  }

  if (mode === 'convection') {
    return (
      <group>
        <mesh position={[0, 1.0, 0]} castShadow>
          <cylinderGeometry args={[1.15, 0.85, 1.5, 26]} />
          <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0, 1.55, 0]}>
          <cylinderGeometry args={[1.02, 1.02, 0.35, 26]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.5} roughness={0.15} transparent opacity={0.92} />
        </mesh>
        <RisingParticles x={-0.45} count={5} color="#F97316" speed={0.55} seconds={seconds} y0={1.0} y1={2.6} spread={0.5} />
        <RisingParticles x={0.45} count={4} color="#7DD3FC" speed={0.4} seconds={seconds} y0={2.4} y1={1.1} spread={0.5} />
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[2.6, 0.2, 1.4]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.8} />
        </mesh>
      </group>
    );
  }

  if (mode === 'radiation') {
    return (
      <group>
        <mesh position={[0, 3.3, -0.6]}>
          <sphereGeometry args={[0.75, 24, 18]} />
          <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={1.6} />
        </mesh>
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.05, 3.3 + Math.sin(a) * 1.05, -0.6]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.35, 0.08, 0.08]} />
              <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={1.2} />
            </mesh>
          );
        })}
        {[0, 1, 2].map((i) => {
          const p = (seconds * 0.5 + i / 3) % 1;
          return <HeatArrow key={i} x={mix(-0.5, 0.5, detNoise(i))} y={mix(2.9, 1.1, p)} z={0.3} color="#FACC15" opacity={0.6} />;
        })}
        <mesh position={[0, 0.55, 0]} scale={[1, 0.55, 1]}>
          <sphereGeometry args={[0.95, 24, 18]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0369A1" emissiveIntensity={0.3} roughness={0.5} />
        </mesh>
      </group>
    );
  }

  if (mode === 'math') {
    const mercury = mix(0.15, 0.95, lv);
    return (
      <group>
        <GlassOfWater x={-0.9} waterColor="#38BDF8" />
        <mesh position={[-0.9, 0.1, 0]}>
          <boxGeometry args={[2.2, 0.2, 1.4]} />
          <meshStandardMaterial color="#F97316" emissive="#EA580C" emissiveIntensity={0.8} />
        </mesh>
        {/* Termometer */}
        <group position={[1.15, 0, 0]}>
          <mesh position={[0, 1.7, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 2.6, 20]} />
            <meshStandardMaterial color="#E0F2FE" transparent opacity={0.35} roughness={0.1} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.45 + mercury * 1.15, 0]}>
            <cylinderGeometry args={[0.13, 0.13, Math.max(0.2, mercury * 2.3), 16]} />
            <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.9} />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <sphereGeometry args={[0.32, 18, 14]} />
            <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.9} />
          </mesh>
        </group>
        {xr > 0.3 && <RisingParticles x={-0.9} count={5} color="#F97316" speed={0.7} seconds={seconds} y0={1.2} y1={2.8} spread={0.6} />}
      </group>
    );
  }

  if (mode === 'phase') {
    const melt = clamp(ph);
    return (
      <group>
        {/* Es mencair: kubus menyusut, genangan membesar */}
        <mesh position={[-0.85, 0.55 + melt * 0.1, 0]} scale={[1 - melt * 0.45, 1 - melt * 0.5, 1 - melt * 0.3]} castShadow>
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial color="#BAE6FD" emissive="#7DD3FC" emissiveIntensity={0.4} roughness={0.15} transparent opacity={0.92} />
        </mesh>
        <mesh position={[-0.85, 0.18, 0]} scale={[1 + melt * 0.9, 1, 1 + melt * 0.7]}>
          <cylinderGeometry args={[0.6, 0.6, 0.22, 22]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.4} roughness={0.15} transparent opacity={0.85} />
        </mesh>
        {/* Uap saat mendidih */}
        {melt > 0.55 && <RisingParticles x={0.85} count={7} color="#E0F2FE" speed={0.8} seconds={seconds} y0={0.8} y1={3.0} spread={0.6} />}
        <mesh position={[0.85, 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.5, 1.1, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0.85, 1.3, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.22, 24]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.6} roughness={0.15} />
        </mesh>
      </group>
    );
  }

  /* quiz */
  return (
    <group>
      <GlassOfWater x={-1.2} waterColor="#38BDF8" />
      <GlassOfWater x={1.2} waterColor="#38BDF8" />
      <RisingParticles x={-1.2} count={3} color="#F97316" speed={0.5} seconds={seconds} y0={1.6} y1={2.8} spread={0.3} />
      <RisingParticles x={1.2} count={6} color="#F97316" speed={0.5} seconds={seconds} y0={1.6} y1={2.8} spread={0.4} />
    </group>
  );
};
