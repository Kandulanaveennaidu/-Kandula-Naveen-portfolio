import { Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const AnalyticsDashboard = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <RoundedBox args={[2.8, 1.4, 0.12]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial color="#0D1634" roughness={0.15} transmission={0.3} transparent opacity={0.8} emissive="#1D4D80" emissiveIntensity={0.25} />
      </RoundedBox>
      <mesh position={[-0.9, 0.2, 0.08]}>
        <planeGeometry args={[0.75, 0.45]} />
        <meshBasicMaterial color="#4DFAFF" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0.15, 0.2, 0.08]}>
        <planeGeometry args={[1.45, 0.45]} />
        <meshBasicMaterial color="#A46DFF" transparent opacity={0.24} />
      </mesh>
      <mesh position={[0, -0.35, 0.08]}>
        <planeGeometry args={[2.4, 0.35]} />
        <meshBasicMaterial color="#3DE4A2" transparent opacity={0.2} />
      </mesh>
      <Html position={[0, 0, 0.12]} center>
        <div className="pointer-events-none w-[320px] rounded-2xl border border-cyan-300/20 bg-slate-900/30 p-4 text-xs text-cyan-100 backdrop-blur-xl">
          <div className="mb-2 flex justify-between"><span>Calls / min</span><strong>12,860</strong></div>
          <div className="mb-2 flex justify-between"><span>Active users</span><strong>487,250</strong></div>
          <div className="flex justify-between"><span>Connected countries</span><strong>124</strong></div>
        </div>
      </Html>
    </group>
  );
};

export default AnalyticsDashboard;
