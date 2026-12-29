import { Line, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { CPK_COLORS, CPK_RADII } from '../../chem/reactions';
import type { AtomNode, BondEdge, CurvedArrow } from '../../chem/types';
import { ChemLabelSprite } from './ChemLabelSprite';

interface MoleculeViewer3DProps {
  atoms: AtomNode[];
  bonds: BondEdge[];
  arrows?: CurvedArrow[];
  showArrows?: boolean;
  showLabels?: boolean;
  selectedAtomId?: string | null;
  onSelectAtom?: (atom: AtomNode) => void;
  cameraPos?: [number, number, number];
}

function hasWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function BondMesh({ from, to, bond }: { from: AtomNode; to: AtomNode; bond: BondEdge }) {
  const start = useMemo(() => new THREE.Vector3(...from.position), [from.position]);
  const end = useMemo(() => new THREE.Vector3(...to.position), [to.position]);
  const isPartial = bond.order === 0.5 || bond.state === 'breaking' || bond.state === 'forming';
  const color =
    bond.state === 'breaking'
      ? '#f59e0b'
      : bond.state === 'forming' || bond.state === 'new'
        ? '#39D6A0'
        : '#9db1a6';

  if (isPartial) {
    return (
      <Line
        points={[from.position, to.position]}
        color={color}
        lineWidth={3}
        dashed
        dashSize={0.14}
        gapSize={0.1}
      />
    );
  }

  const delta = end.clone().sub(start);
  const len = delta.length();
  const dir = delta.clone().normalize();
  const mid = start.clone().add(delta.clone().multiplyScalar(0.5));
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

  const perp = new THREE.Vector3(0, 0, 1);
  if (Math.abs(dir.dot(perp)) > 0.9) perp.set(0, 1, 0);
  const side = dir.clone().cross(perp).normalize();

  const offsets =
    bond.order === 2
      ? [-0.08, 0.08]
      : bond.order === 3
        ? [-0.11, 0, 0.11]
        : bond.order === 1.5
          ? [-0.075, 0.075]
          : [0];

  return (
    <group>
      {offsets.map((off, idx) => {
        const pos = mid.clone().add(side.clone().multiplyScalar(off));
        return (
          <mesh key={idx} position={pos.toArray()} quaternion={quat}>
            <cylinderGeometry args={[bond.order >= 2 ? 0.048 : 0.068, bond.order >= 2 ? 0.048 : 0.068, len, 14]} />
            <meshStandardMaterial
              color={color}
              metalness={0.35}
              roughness={0.3}
              emissive={bond.state === 'new' ? '#39D6A0' : '#000000'}
              emissiveIntensity={bond.state === 'new' ? 0.35 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CurvedArrowMesh({ arrow }: { arrow: CurvedArrow }) {
  const { pts, tipPos, tipQuat } = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...arrow.fromPos),
      new THREE.Vector3(...arrow.controlPos),
      new THREE.Vector3(...arrow.toPos),
    );
    const sampled = curve.getPoints(28).map((v) => [v.x, v.y, v.z] as [number, number, number]);
    const end = curve.getPoint(1);
    const tan = curve.getTangent(1).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    return { pts: sampled, tipPos: end.toArray() as [number, number, number], tipQuat: quat };
  }, [arrow]);

  const color = arrow.kind === 'fishhook' ? '#f59e0b' : '#39D6A0';
  return (
    <group>
      <Line points={pts} color={color} lineWidth={2.8} dashed={arrow.kind === 'fishhook'} dashSize={0.14} gapSize={0.07} />
      <mesh position={tipPos} quaternion={tipQuat}>
        <coneGeometry args={[arrow.kind === 'fishhook' ? 0.09 : 0.11, 0.24, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} />
      </mesh>
    </group>
  );
}

function MoleculeScene({
  atoms,
  bonds,
  arrows = [],
  showArrows = true,
  showLabels = true,
  selectedAtomId,
  onSelectAtom,
}: MoleculeViewer3DProps) {
  const { invalidate } = useThree();
  const atomMap = useMemo(() => new Map(atoms.map((a) => [a.id, a])), [atoms]);

  useEffect(() => {
    invalidate();
  }, [atoms, bonds, arrows, showArrows, showLabels, selectedAtomId, invalidate]);

  return (
    <>
      <hemisphereLight args={['#E8F0EA', '#091B15', 0.9]} />
      <directionalLight position={[5, 6, 5]} intensity={2.0} color="#f8fafc" />
      <directionalLight position={[-4, -2, -4]} intensity={1.1} color="#39D6A0" />

      {/* Subtle calibration floor grid */}
      <gridHelper args={[10, 20, '#19362b', '#0b1e17']} position={[0, -2.5, 0]} />

      {/* Atoms */}
      {atoms.map((atom) => {
        const radius = CPK_RADII[atom.element] ?? 0.35;
        const color = CPK_COLORS[atom.element] ?? '#9ca3af';
        const isSelected = selectedAtomId === atom.id;
        const roleGlow =
          atom.role === 'nucleophile'
            ? '#39D6A0'
            : atom.role === 'electrophile'
              ? '#52C9E8'
              : atom.role === 'radical'
                ? '#f59e0b'
                : isSelected
                  ? '#39D6A0'
                  : '#000000';
        return (
          <group key={atom.id} position={atom.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectAtom?.(atom);
              }}
            >
              <sphereGeometry args={[radius, 28, 24]} />
              <meshStandardMaterial
                color={color}
                roughness={0.28}
                metalness={0.22}
                emissive={roleGlow}
                emissiveIntensity={isSelected ? 0.65 : atom.role ? 0.25 : 0}
              />
            </mesh>
            {isSelected && (
              <mesh>
                <sphereGeometry args={[radius * 1.28, 20, 16]} />
                <meshBasicMaterial color="#39D6A0" wireframe transparent opacity={0.45} />
              </mesh>
            )}
            {showLabels && (atom.label || atom.formalCharge || atom.element !== 'H') && (
              <ChemLabelSprite
                text={
                  atom.label
                    ? atom.label
                    : `${atom.element}${atom.formalCharge ? (atom.formalCharge > 0 ? '⁺' : '⁻') : ''}`
                }
                position={[0, radius + 0.28, 0]}
                color={atom.formalCharge && atom.formalCharge < 0 ? '#39D6A0' : atom.formalCharge && atom.formalCharge > 0 ? '#60a5fa' : '#E8F0EA'}
                scale={0.21}
              />
            )}
          </group>
        );
      })}

      {/* Bonds */}
      {bonds.map((bond) => {
        const from = atomMap.get(bond.from);
        const to = atomMap.get(bond.to);
        if (!from || !to) return null;
        return <BondMesh key={bond.id} from={from} to={to} bond={bond} />;
      })}

      {/* Curved Electron-Pushing Arrows */}
      {showArrows && arrows.map((ar) => <CurvedArrowMesh key={ar.id} arrow={ar} />)}

      <OrbitControls enableDamping dampingFactor={0.08} minDistance={2.2} maxDistance={14} />
    </>
  );
}

export function MoleculeViewer3D(props: MoleculeViewer3DProps) {
  const [webglOk] = useState(() => hasWebGL());

  if (!webglOk) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <div className="a-glass-card max-w-sm rounded-xl p-4 text-xs text-[#82988C]">
          WebGL unavailable — {props.atoms.length} atoms, {props.bonds.length} bonds indexed.
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        frameloop="demand"
        camera={{ position: props.cameraPos ?? [0.6, 1.8, 6.2], fov: 38, near: 0.1, far: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <MoleculeScene {...props} />
      </Canvas>
    </div>
  );
}
