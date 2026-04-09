export function LaunchPad() {
  return (
    <group position={[0, 0, 0]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#0c1422" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[-3, 10, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 20, 1.2]} />
        <meshStandardMaterial color="#4b5160" roughness={0.85} />
      </mesh>
      <mesh position={[-1.3, 14.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.4, 1]} />
        <meshStandardMaterial color="#676e7e" roughness={0.78} />
      </mesh>
    </group>
  );
}
