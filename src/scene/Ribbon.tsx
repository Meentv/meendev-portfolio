import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { journey, lerp, seg } from '../lib/journey';
import { projects } from '../data/projects';

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform float uProgress;
  uniform float uIntensity;
  uniform vec3 uA;
  uniform vec3 uB;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir))), 2.0);
    float flow = smoothstep(0.55, 0.0, abs(fract(vUv.x - uProgress * 1.7) - 0.5));
    vec3 base = mix(uA, uB, smoothstep(0.0, 1.0, vUv.x));
    vec3 colour = base * (0.3 + 0.45 * flow) + vec3(0.85, 0.9, 1.0) * flow * 0.5 + fresnel * 0.4 * uB;
    gl_FragColor = vec4(colour * uIntensity, 1.0);
  }
`;

const CURVE = [
  [0.0, 0.0, 0.2],
  [2.1, 1.0, -1.6],
  [3.2, 0.0, -3.7],
  [1.2, -1.3, -5.5],
  [-1.4, -1.7, -6.3],
  [-3.4, -0.5, -5.1],
  [-3.6, 1.2, -3.0],
  [-2.0, 1.9, -1.1],
  [0.2, 1.4, 0.2],
];

function Panels({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const shots = useMemo(() => projects.filter((project) => project.image), []);
  const urls = useMemo(() => shots.map((project) => project.image!.replace('.jpg', '-panel.jpg')), [shots]);
  const textures = useTexture(urls) as THREE.Texture[];
  const groups = useRef<(THREE.Group | null)[]>([]);
  const materials = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const size = useThree((state) => state.size);
  const mobile = size.width < 768;

  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
    });
  }, [textures]);

  const count = urls.length;

  const anchors = useMemo(() => {
    const lookAt = new THREE.Vector3(0, 0, -1.6);
    const helper = new THREE.Object3D();
    return Array.from({ length: count }, (_, index) => {
      const t = (index + 0.5) / count;
      const point = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const outward = new THREE.Vector3(tangent.z, 0.18, -tangent.x).normalize().multiplyScalar(0.62);
      const position = point.clone().add(outward);
      helper.position.copy(position);
      helper.lookAt(lookAt);
      return { position, quaternion: helper.quaternion.clone() };
    });
  }, [curve, count]);

  const grid = useMemo(() => {
    const cols = mobile ? 2 : 3;
    const rows = Math.ceil(count / cols);
    const gapX = mobile ? 1.15 : 1.65;
    const gapY = mobile ? 1.0 : 1.05;
    const offsetY = mobile ? 0 : 0.45;
    return Array.from({ length: count }, (_, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return new THREE.Vector3(
        (col - (cols - 1) / 2) * gapX,
        ((rows - 1) / 2 - row) * gapY + offsetY,
        0.35
      );
    });
  }, [count, mobile]);

  useFrame(() => {
    const p = journey.smooth;
    const appear = seg(p, 0.09, 0.22);
    const detach = seg(p, 0.28, 0.42);
    const fade = 1 - seg(p, 0.4, 0.47);
    const opacity = appear * fade;

    groups.current.forEach((group, index) => {
      if (!group) return;
      group.position.lerpVectors(anchors[index].position, grid[index], detach);
      group.scale.setScalar(lerp(0.94, mobile ? 0.8 : 1.22, detach));
      group.visible = opacity > 0.02;
      const material = materials.current[index];
      if (material) material.opacity = opacity;
    });
  });

  return (
    <group>
      {anchors.map((anchor, index) => (
        <group
          key={urls[index]}
          ref={(node) => {
            groups.current[index] = node;
          }}
          position={anchor.position}
          quaternion={anchor.quaternion}
        >
          <mesh>
            <planeGeometry args={[1.4, 0.88]} />
            <meshBasicMaterial
              ref={(material) => {
                materials.current[index] = material;
              }}
              map={textures[index]}
              toneMapped={false}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, 0, -0.006]} scale={[1.045, 1.07, 1]}>
            <planeGeometry args={[1.4, 0.88]} />
            <meshBasicMaterial color="#A7DDE1" transparent opacity={0.08} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** The ribbon that carries project fragments through the scene. */
export default function Ribbon() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 1100);
    return () => window.clearTimeout(id);
  }, []);

  const curve = useMemo(() => {
    const points = CURVE.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    return new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.6);
  }, []);

  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 340, 0.048, 8, true), [curve]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uProgress: { value: 0 },
          uIntensity: { value: 0.4 },
          uA: { value: new THREE.Color('#7770E8') },
          uB: { value: new THREE.Color('#A7DDE1') },
        },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        side: THREE.DoubleSide,
      }),
    []
  );

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    const p = journey.smooth;
    const uniforms = material.uniforms;
    uniforms.uProgress.value = journey.reduced ? 0.2 : state.clock.elapsedTime * 0.06 + p * 0.9;
    uniforms.uIntensity.value = lerp(0.35, 1, seg(p, 0.04, 0.3)) * (1 - seg(p, 0.68, 0.9) * 0.85);
  });

  return (
    <group>
      <mesh geometry={geometry} material={material} frustumCulled={false} />
      {ready && <Panels curve={curve} />}
    </group>
  );
}
