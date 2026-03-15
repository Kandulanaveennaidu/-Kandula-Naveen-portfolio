import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const PhoneModel = ({ expanded, hovered }) => {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.6) * 0.08;
  });

  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group ref={groupRef} position={[expanded ? 1 : 0, -0.2, 0]} scale={hovered ? 1.07 : 1}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.2, 0.18, 0.75]} />
          <meshStandardMaterial color={hovered ? "#4DFAFF" : "#1C2A4D"} metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.16, -0.18]} castShadow>
          <boxGeometry args={[0.65, 0.08, 0.35]} />
          <meshStandardMaterial color="#80BFFF" emissive="#56D8FF" emissiveIntensity={hovered ? 0.5 : 0.15} />
        </mesh>
        {[...Array(12)].map((_, i) => (
          <mesh key={i} position={[-0.45 + (i % 4) * 0.25, 0.12, 0.12 + Math.floor(i / 4) * 0.17]}>
            <cylinderGeometry args={[0.045, 0.045, 0.04, 24]} />
            <meshStandardMaterial color="#6A6FF8" emissive="#4DFAFF" emissiveIntensity={hovered ? 0.3 : 0.08} />
          </mesh>
        ))}
        {expanded && (
          <>
            <mesh position={[-1, 0.2, 0]}>
              <boxGeometry args={[0.35, 0.05, 0.2]} />
              <meshStandardMaterial color="#99E7FF" emissive="#4DFAFF" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[1, -0.1, 0]}>
              <boxGeometry args={[0.4, 0.08, 0.28]} />
              <meshStandardMaterial color="#B4A5FF" emissive="#A46DFF" emissiveIntensity={0.5} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
};

export default PhoneModel;
