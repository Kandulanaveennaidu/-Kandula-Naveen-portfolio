import { Cloud, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const CloudPBX = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      <Cloud position={[0, 0.2, 0]} segments={28} volume={12} color="#8AA9FF" opacity={0.4} fade={25} speed={0.2} />
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[-1 + i * 0.4, -0.45 + ((i + 1) % 2) * 0.1, -0.4 + i * 0.06]}>
          <boxGeometry args={[0.25, 0.5, 0.25]} />
          <meshStandardMaterial color="#1C2A4D" emissive="#4DFAFF" emissiveIntensity={0.22} />
        </mesh>
      ))}
      <Sparkles count={180} size={2.5} speed={0.45} color="#4DFAFF" scale={[4, 1.8, 2.4]} />
    </group>
  );
};

export default CloudPBX;
