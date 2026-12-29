/**
 * Exact real hydrogen-like atomic orbital wavefunctions ψ_{n,l,m}(r, θ, φ)
 * in atomic units (a₀ = 1, Z = 1 for Hydrogen; exact for any 1-electron ion H, He⁺, Li²⁺).
 * Multi-electron atoms are educational approximations using effective nuclear charge Z_eff.
 */

export function factorial(n: number): number {
  let out = 1;
  for (let i = 2; i <= n; i++) out *= i;
  return out;
}

/** Generalized (associated) Laguerre polynomial L_k^alpha(x) via stable recurrence */
export function assocLaguerre(k: number, alpha: number, x: number): number {
  if (k <= 0) return 1;
  if (k === 1) return 1 + alpha - x;
  let L0 = 1;
  let L1 = 1 + alpha - x;
  for (let i = 2; i <= k; i++) {
    const Li = ((2 * i - 1 + alpha - x) * L1 - (i - 1 + alpha) * L0) / i;
    L0 = L1;
    L1 = Li;
  }
  return L1;
}

/** Associated Legendre polynomial P_l^m(x) for m >= 0, x in [-1, 1] (no Condon-Shortley phase sign) */
export function assocLegendre(l: number, m: number, x: number): number {
  const absM = Math.abs(m);
  let pmm = 1;
  if (absM > 0) {
    const somx2 = Math.sqrt(Math.max(0, (1 - x) * (1 + x)));
    let fact = 1;
    for (let i = 1; i <= absM; i++) {
      pmm *= fact * somx2;
      fact += 2;
    }
  }
  if (l === absM) return pmm;
  let pmmp1 = x * (2 * absM + 1) * pmm;
  if (l === absM + 1) return pmmp1;
  let pll = 0;
  for (let ll = absM + 2; ll <= l; ll++) {
    pll = ((2 * ll - 1) * x * pmmp1 - (ll + absM - 1) * pmm) / (ll - absM);
    pmm = pmmp1;
    pmmp1 = pll;
  }
  return pll;
}

/** Normalized radial wavefunction R_{n,l}(r) in units of a₀^(-3/2) */
export function radialWavefunction(n: number, l: number, r: number, Z = 1): number {
  const rho = (2 * Z * r) / n;
  const k = n - l - 1;
  const pref = Math.sqrt(
    ((2 * Z) / n) ** 3 * (factorial(k) / (2 * n * factorial(n + l))),
  );
  return pref * Math.exp(-rho / 2) * rho ** l * assocLaguerre(k, 2 * l + 1, rho);
}

/** Normalized real spherical harmonic Y_{l,m}(θ, φ) */
export function realSphericalHarmonic(l: number, ml: number, theta: number, phi: number): number {
  const m = Math.abs(ml);
  const norm = Math.sqrt(
    ((2 * l + 1) / (4 * Math.PI)) * (factorial(l - m) / factorial(l + m)),
  );
  const plm = assocLegendre(l, m, Math.cos(theta));
  if (ml === 0) return norm * plm;
  if (ml > 0) return Math.SQRT2 * norm * plm * Math.cos(m * phi);
  return Math.SQRT2 * norm * plm * Math.sin(m * phi);
}

/** Complete real hydrogenic wavefunction ψ_{n,l,ml}(x, y, z) in Cartesian Bohr radii */
export function evalOrbitalCartesian(
  n: number,
  l: number,
  ml: number,
  x: number,
  y: number,
  z: number,
  Z = 1,
): number {
  const r = Math.sqrt(x * x + y * y + z * z);
  if (r < 1e-12) {
    return l === 0 ? radialWavefunction(n, 0, 0, Z) * realSphericalHarmonic(0, 0, 0, 0) : 0;
  }
  const theta = Math.acos(Math.max(-1, Math.min(1, z / r)));
  const phi = Math.atan2(y, x);
  return radialWavefunction(n, l, r, Z) * realSphericalHarmonic(l, ml, theta, phi);
}

export function validateQuantumNumbers(n: number, l: number, ml: number): {
  valid: boolean;
  error?: string;
} {
  if (!Number.isInteger(n) || n < 1 || n > 4) {
    return { valid: false, error: 'Principal quantum number n must be an integer in [1, 4].' };
  }
  if (!Number.isInteger(l) || l < 0 || l >= n) {
    return { valid: false, error: `Azimuthal quantum number l must satisfy 0 ≤ l ≤ n − 1 (0..${n - 1}).` };
  }
  if (!Number.isInteger(ml) || ml < -l || ml > l) {
    return { valid: false, error: `Magnetic quantum number m_l must satisfy −l ≤ m_l ≤ +l (−${l}..+${l}).` };
  }
  return { valid: true };
}

export function computeNodeCounts(n: number, l: number): {
  totalNodes: number;
  angularNodes: number;
  radialNodes: number;
} {
  return {
    totalNodes: n - 1,
    angularNodes: l,
    radialNodes: n - l - 1,
  };
}

export function getOrbitalName(n: number, l: number, ml: number): string {
  const subshells = ['s', 'p', 'd', 'f'];
  const sub = subshells[l] ?? '?';
  if (l === 0) return `${n}s`;
  if (l === 1) {
    const map: Record<number, string> = { 1: 'px', [-1]: 'py', 0: 'pz' };
    return `${n}${map[ml] ?? 'p'}`;
  }
  if (l === 2) {
    const map: Record<number, string> = {
      0: 'dz²',
      1: 'dxz',
      [-1]: 'dyz',
      2: 'dx²−y²',
      [-2]: 'dxy',
    };
    return `${n}${map[ml] ?? 'd'}`;
  }
  if (l === 3) {
    const map: Record<number, string> = {
      0: 'fz³',
      1: 'fxz²',
      [-1]: 'fyz²',
      2: 'fz(x²−y²)',
      [-2]: 'fxyz',
      3: 'fx(x²−3y²)',
      [-3]: 'fy(3x²−y²)',
    };
    return `${n}${map[ml] ?? 'f'}`;
  }
  return `${n}${sub} (m=${ml})`;
}

/** Find exact radial node radii where R_{n,l}(r) = 0 via sign-change bisection */
export function findRadialNodeRadii(n: number, l: number, Z = 1): number[] {
  const expected = n - l - 1;
  if (expected <= 0) return [];
  const rMax = Math.max(18, n * n * 4.5 / Z);
  const steps = 600;
  const dr = rMax / steps;
  const roots: number[] = [];

  let prevR = 0.05;
  let prevVal = radialWavefunction(n, l, prevR, Z);
  for (let i = 1; i <= steps; i++) {
    const r = 0.05 + i * dr;
    const val = radialWavefunction(n, l, r, Z);
    if (prevVal === 0 || (prevVal < 0 && val > 0) || (prevVal > 0 && val < 0)) {
      let lo = prevR;
      let hi = r;
      let fLo = prevVal;
      for (let b = 0; b < 28; b++) {
        const mid = (lo + hi) / 2;
        const fMid = radialWavefunction(n, l, mid, Z);
        if (Math.sign(fMid) === Math.sign(fLo)) {
          lo = mid;
          fLo = fMid;
        } else {
          hi = mid;
        }
      }
      roots.push((lo + hi) / 2);
      if (roots.length === expected) break;
    }
    prevR = r;
    prevVal = val;
  }
  return roots;
}

/** Radial distribution function curve 4π r² [R_{n,l}(r)]² */
export function sampleRdfCurve(
  n: number,
  l: number,
  Z = 1,
  points = 120,
): Array<{ r: number; rdf: number; R: number }> {
  const rMax = Math.max(8, n * n * 3.8 / Z);
  const out: Array<{ r: number; rdf: number; R: number }> = [];
  for (let i = 0; i < points; i++) {
    const r = (i / (points - 1)) * rMax;
    const R = radialWavefunction(n, l, Math.max(0.01, r), Z);
    out.push({ r, R, rdf: 4 * Math.PI * r * r * R * R });
  }
  return out;
}

/** Build deterministic point cloud samples of ψ(x,y,z) for crisp 3D WebGL lobe & node rendering */
export function sampleOrbitalPointCloud(
  n: number,
  l: number,
  ml: number,
  mode: 'wavefunction' | 'probability' | 'phase' | 'nodes',
  maxPoints = 3200,
): {
  positions: Float32Array;
  colors: Float32Array;
  count: number;
  extent: number;
  maxPsi: number;
} {
  const rMax = Math.max(6, n * n * 2.55 + 2.5);
  const samples: Array<{ x: number; y: number; z: number; psi: number }> = [];

  // Deterministic pseudo-random Halton/LCG sampling for reproducible orbitals
  let seed = (n * 73856093) ^ (l * 19349663) ^ ((ml + 7) * 83492791);
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let maxPsi = 1e-9;
  const probeCount = 4500;
  for (let i = 0; i < probeCount; i++) {
    const u = rand() * 2 - 1;
    const v = rand() * 2 - 1;
    const w = rand() * 2 - 1;
    const x = u * rMax;
    const y = v * rMax;
    const z = w * rMax;
    if (x * x + y * y + z * z > rMax * rMax) continue;
    const psi = evalOrbitalCartesian(n, l, ml, x, y, z, 1);
    const ap = Math.abs(psi);
    if (ap > maxPsi) maxPsi = ap;
  }

  let attempts = 0;
  while (samples.length < maxPoints && attempts < 140000) {
    attempts++;
    const x = (rand() * 2 - 1) * rMax;
    const y = (rand() * 2 - 1) * rMax;
    const z = (rand() * 2 - 1) * rMax;
    if (x * x + y * y + z * z > rMax * rMax) continue;
    const psi = evalOrbitalCartesian(n, l, ml, x, y, z, 1);
    const rel = Math.abs(psi) / maxPsi;

    if (mode === 'nodes') {
      // Sample points very near ψ = 0 nodal surfaces (excluding outer empty tail)
      const r = Math.sqrt(x * x + y * y + z * z);
      if (r < rMax * 0.85 && rel < 0.032 && rand() < 0.25) {
        samples.push({ x, y, z, psi });
      }
    } else if (mode === 'probability') {
      if (rand() < (rel * rel) * 1.45) {
        samples.push({ x, y, z, psi });
      }
    } else {
      // wavefunction or phase
      if (rand() < rel * 1.15 && rel > 0.08) {
        samples.push({ x, y, z, psi });
      }
    }
  }

  const positions = new Float32Array(samples.length * 3);
  const colors = new Float32Array(samples.length * 3);
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    positions[i * 3] = s.x;
    positions[i * 3 + 1] = s.z; // Map quantum Z up to Three.js Y up
    positions[i * 3 + 2] = -s.y;

    const rel = Math.min(1, Math.abs(s.psi) / maxPsi);
    if (mode === 'nodes') {
      // Amber/gold nodal zero-surface highlight
      colors[i * 3] = 0.96;
      colors[i * 3 + 1] = 0.68;
      colors[i * 3 + 2] = 0.16;
    } else if (mode === 'probability') {
      // Emerald -> cyan probability intensity |ψ|²
      colors[i * 3] = 0.12 + 0.35 * rel;
      colors[i * 3 + 1] = 0.62 + 0.34 * rel;
      colors[i * 3 + 2] = 0.56 + 0.4 * rel;
    } else {
      // Phase lobes: Emerald (+ψ) vs Cyan/Indigo (−ψ)
      if (s.psi >= 0) {
        colors[i * 3] = 0.22;
        colors[i * 3 + 1] = 0.84;
        colors[i * 3 + 2] = 0.63;
      } else {
        colors[i * 3] = 0.28;
        colors[i * 3 + 1] = 0.62;
        colors[i * 3 + 2] = 0.96;
      }
    }
  }

  return { positions, colors, count: samples.length, extent: rMax, maxPsi };
}
