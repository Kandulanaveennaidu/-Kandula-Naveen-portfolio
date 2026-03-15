import { Suspense, useMemo } from "react";
import { AdaptiveDpr, Environment, Float, OrbitControls, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";

import AnalyticsDashboard from "../AnalyticsDashboard";
import CloudPBX from "../CloudPBX";
import GlobeNetwork from "../GlobeNetwork";
import PhoneModel from "../PhoneModel";
import use3DInteraction from "../../hooks/use3DInteraction";

const SceneContent = ({ progress }) => {
  const phoneInteraction = use3DInteraction();

  const signalPoints = useMemo(() => {
    const amount = 300;
    const positions = new Float32Array(amount * 3);
    for (let i = 0; i < amount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return positions;
  }, []);

  const mode = Math.floor(progress * 10);

  return (
    <>
      <color attach="background" args={["#020617"]} />
      <fog attach="fog" args={["#020617", 8, 22]} />
      <ambientLight intensity={0.6} />
      <directionalLight intensity={1.5} color="#95A4FF" position={[3, 4, 5]} castShadow />
      <pointLight color="#4DFAFF" intensity={2.5} position={[-4, 1, 3]} />
      <pointLight color="#A46DFF" intensity={2} position={[4, -1, -1]} />

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={signalPoints.length / 3} array={signalPoints} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#4DFAFF" transparent opacity={0.8} sizeAttenuation />
      </points>

      {mode <= 1 && <GlobeNetwork />}
      {mode === 2 && <group {...phoneInteraction.bind}><PhoneModel hovered={phoneInteraction.hovered} expanded={phoneInteraction.expanded} /></group>}
      {mode === 3 && <CloudPBX />}
      {mode === 4 && <GlobeNetwork />}
      {mode === 5 && <AnalyticsDashboard />}
      {mode === 6 && (
        <group>
          {["AI Routing", "Auto Attendant", "Call Recording", "CRM", "Softphone"].map((item, index) => (
            <Float key={item} speed={2 + index * 0.2} position={[-1.6 + index * 0.8, Math.sin(index) * 0.4, -0.6 + index * 0.15]}>
              <mesh>
                <planeGeometry args={[0.6, 0.35]} />
                <meshStandardMaterial color="#102043" emissive={index % 2 ? "#4DFAFF" : "#A46DFF"} emissiveIntensity={0.35} transparent opacity={0.85} />
              </mesh>
            </Float>
          ))}
        </group>
      )}
      {mode === 7 && <CloudPBX />}
      {mode === 8 && (
        <group>
          {[0, 1, 2].map((i) => (
            <Float key={i} speed={2} position={[-1.2 + i * 1.2, 0, 0]}>
              <mesh rotation={[0.1, i * 0.2, 0]}>
                <boxGeometry args={[0.95, 1.2, 0.05]} />
                <meshPhysicalMaterial color="#112349" emissive="#4DFAFF" emissiveIntensity={0.2 + i * 0.12} transmission={0.2} roughness={0.2} />
              </mesh>
            </Float>
          ))}
        </group>
      )}
      {mode === 9 && <AnalyticsDashboard />}
      {mode >= 10 && <GlobeNetwork />}

      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.15} />
      <AdaptiveDpr pixelated />
      <Preload all />
    </>
  );
};

const TelecomScene = ({ progress }) => (
  <Canvas camera={{ position: [0, 0.2, 4.4], fov: 50 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.5]} shadows>
    <Suspense fallback={null}>
      <SceneContent progress={progress} />
    </Suspense>
  </Canvas>
);

export default TelecomScene;
