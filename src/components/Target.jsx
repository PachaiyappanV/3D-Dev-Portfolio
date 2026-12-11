import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * Local geometric target stand.
 * Replaces the old remote Supabase GLTF (vazxmix...supabase.co) that no longer resolves
 * and was crashing the entire Hero Canvas.
 */
const Target = (props) => {
  const targetRef = useRef();

  const materials = useMemo(
    () => ({
      wood: new THREE.MeshStandardMaterial({ color: '#8b5a2b', roughness: 0.85 }),
      white: new THREE.MeshStandardMaterial({ color: '#f5f5f5', roughness: 0.6 }),
      red: new THREE.MeshStandardMaterial({ color: '#d62828', roughness: 0.55 }),
      yellow: new THREE.MeshStandardMaterial({ color: '#f4d35e', roughness: 0.5 }),
    }),
    [],
  );

  useGSAP(() => {
    if (!targetRef.current) return;
    gsap.to(targetRef.current.position, {
      y: targetRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      {/* Stand pole */}
      <mesh position={[0, -0.55, 0]} material={materials.wood}>
        <cylinderGeometry args={[0.06, 0.08, 1.4, 16]} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -1.25, 0]} material={materials.wood}>
        <cylinderGeometry args={[0.35, 0.4, 0.12, 24]} />
      </mesh>

      {/* Target board (facing camera-ish) */}
      <group position={[0, 0.35, 0]} rotation={[0, 0, 0]}>
        <mesh position={[0, 0, -0.04]} material={materials.wood}>
          <cylinderGeometry args={[0.55, 0.55, 0.08, 48]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.white}>
          <circleGeometry args={[0.5, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.01]} rotation={[Math.PI / 2, 0, 0]} material={materials.red}>
          <circleGeometry args={[0.35, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} material={materials.white}>
          <circleGeometry args={[0.22, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]} material={materials.red}>
          <circleGeometry args={[0.12, 48]} />
        </mesh>
        <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]} material={materials.yellow}>
          <circleGeometry args={[0.05, 48]} />
        </mesh>
      </group>
    </group>
  );
};

export default Target;
