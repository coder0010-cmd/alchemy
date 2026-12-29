import { Line, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { findRadialNodeRadii, sampleOrbitalPointCloud } from '../../chem/hydrogenic';
import { ChemLabelSprite } from './ChemLabelSprite';

export type OrbitalVisMode = 'wavefunction' | 'probability' | 'phase' | 'nodes';

interface OrbitalViewer3DProps {
  n: number;
  l: number;
  ml: number;
  mode: OrbitalVisMode;
  showNodeSurfaces: boolean;
  sectionCut: boolean;
  pointOpacity: number;
}

function OrbitalScene({
  n,
  l,
  ml,
  mode,
  showNodeSurfaces,
  sectionCut,
  pointOpacity,
}: OrbitalViewer3DProps) {
  const { invalidate } = useThree();

  const cloud = useMemo(
    () => sampleOrbitalPointCloud(n, l, ml, mode, 3400),
    [n, l, ml, mode],
  );
  const radialNodes = useMemo(() => findRadialNodeRadii(n, l, 1), [n, l]);

  const geometry = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    for (let i = 0; i < cloud.count; i++) {
      const x = cloud.positions[i * 3];
      const y = cloud.positions[i * 3 + 1];
      const z = cloud.positions[i * 3 + 2];
      // Optional front-octant section cut (hide x > 0 && z > 0) to reveal interior radial nodes!
      if (sectionCut && x > 0 && z > 0) continue;
      pos.push(x, y, z);
      col.push(cloud.colors[i * 3], cloud.colors[i * 3 + 1], cloud.colors[i * 3 + 2]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return geo;
  }, [cloud, sectionCut]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    invalidate();
  }, [geometry, showNodeSurfaces, pointOpacity, invalidate]);

  const ax = cloud.extent * 0.92;

  return (
    <>
      <hemisphereLight args={['#E8F0EA', '#091B15', 0.9]} />

      {/* Nucleus marker */}
      <mesh>
        <sphereGeometry args={[Math.max(0.22, cloud.extent * 0.025), 16, 16]} />
        <meshBasicMaterial color="#E8F0EA" />
      </mesh>

      {/* Real hydrogenic wavefunction / probability / nodal point cloud */}
      <points geometry={geometry}>
        <pointsMaterial
          size={cloud.extent * 0.022}
          vertexColors
          transparent
          opacity={pointOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Explicit exact radial nodal spheres (R_{n,l}(r) = 0) */}
      {(showNodeSurfaces || mode === 'nodes') &&
        radialNodes.map((rad, i) => (
          <mesh key={i}>
            <sphereGeometry args={[rad, 32, 24]} />
            <meshBasicMaterial
              color="#f59e0b"
              wireframe
              transparent
              opacity={mode === 'nodes' ? 0.34 : 0.16}
            />
          </mesh>
        ))}

      {/* Angular nodal plane visual guide for pz (l=1, ml=0 -> xy plane => Three.js xz plane) */}
      {(showNodeSurfaces || mode === 'nodes') && l === 1 && ml === 0 && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[ax * 1.65, ax * 1.65]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}

      {/* Axes */}
      <Line points={[[-ax, 0, 0], [ax, 0, 0]]} color="#3b5e50" lineWidth={1} />
      <Line points={[[0, -ax, 0], [0, ax, 0]]} color="#39D6A0" lineWidth={1} />
      <Line points={[[0, 0, -ax], [0, 0, ax]]} color="#3b5e50" lineWidth={1} />
      <ChemLabelSprite text="X" position={[ax * 1.08, 0, 0]} color="#82988C" bg={null} scale={cloud.extent * 0.09} />
      <ChemLabelSprite text="Z" position={[0, ax * 1.08, 0]} color="#39D6A0" bg={null} scale={cloud.extent * 0.09} />
      <ChemLabelSprite text="Y" position={[0, 0, -ax * 1.08]} color="#82988C" bg={null} scale={cloud.extent * 0.09} />

      <OrbitControls enableDamping dampingFactor={0.08} minDistance={cloud.extent * 0.7} maxDistance={cloud.extent * 4.2} />
    </>
  );
}

export function OrbitalViewer3D(props: OrbitalViewer3DProps) {
  const extent = Math.max(6, props.n * props.n * 2.55 + 2.5);
  return (
    <div className="relative h-full w-full">
      <Canvas
        frameloop="demand"
        camera={{ position: [extent * 1.55, extent * 1.1, extent * 1.95], fov: 40, near: 0.1, far: 250 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <OrbitalScene {...props} />
      </Canvas>
    </div>
  );
}
