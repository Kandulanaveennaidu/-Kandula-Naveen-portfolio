import { Line, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const cityPositions = [
  new THREE.Vector3(0.4, 0.45, 0.72),
  new THREE.Vector3(-0.2, 0.62, -0.72),
  new THREE.Vector3(0.76, -0.1, -0.52),
  new THREE.Vector3(-0.75, -0.24, 0.45),
  new THREE.Vector3(0.05, -0.68, 0.66),
];

const GlobeNetwork = () => {
  const globe = useRef();
  const satellites = useRef();

  const arcs = useMemo(
    () => [
      [cityPositions[0], cityPositions[1]],
      [cityPositions[1], cityPositions[2]],
      [cityPositions[2], cityPositions[3]],
      [cityPositions[3], cityPositions[4]],
      [cityPositions[4], cityPositions[0]],
    ],
    []
  );

  useFrame((state, delta) => {
    if (globe.current) globe.current.rotation.y += delta * 0.08;
    if (satellites.current) satellites.current.rotation.y -= delta * 0.35;
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.6;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <Stars radius={80} depth={45} count={2500} factor={3} saturation={0.6} fade speed={1} />
      <mesh ref={globe}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial color="#0A2A66" metalness={0.2} roughness={0.2} emissive="#1A7FFF" emissiveIntensity={0.22} clearcoat={1} />
      </mesh>
      {cityPositions.map((position, index) => (
        <mesh key={index} position={position.clone().multiplyScalar(1.03)}>
          <sphereGeometry args={[0.03, 24, 24]} />
          <meshBasicMaterial color="#4DFAFF" />
        </mesh>
      ))}
      {arcs.map(([start, end], index) => (
        <Line key={index} points={[start, new THREE.Vector3(0, 0.4, 0), end]} color="#55E3FF" lineWidth={1.2} transparent opacity={0.8} />
      ))}
      <group ref={satellites}>
        {[...Array(4)].map((_, index) => {
          const angle = (Math.PI * 2 * index) / 4;
          return (
            <mesh key={index} position={[Math.cos(angle) * 1.85, Math.sin(angle * 1.6) * 0.35, Math.sin(angle) * 1.85]}>
              <boxGeometry args={[0.15, 0.08, 0.08]} />
              <meshStandardMaterial color="#91A3FF" emissive="#A46DFF" emissiveIntensity={0.8} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

export default GlobeNetwork;
