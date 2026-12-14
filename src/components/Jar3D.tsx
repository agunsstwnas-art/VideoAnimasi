import React, { useLayoutEffect, useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useVideoConfig } from 'remotion';

/*
 * Guci delapan naga. 8 modul berjarak 45°.
 * Tiap modul (bingkai lokal radial, +x = keluar dari guci): leher, kepala naga
 * dengan rahang berengsel, satu bola, dan satu katak tepat di bawahnya.
 */

const HEAD_POS = new THREE.Vector2(2.3, 2.7);
const HEAD_TILT = -1.0; // rad, kepala mengarah ke bawah-luar
const BALL_IN_JAW = new THREE.Vector2(0.38, -0.07); // dalam bingkai kepala
const PLINTH_Y = 0.15;
const FROG_R = (() => {
  const c = Math.cos(HEAD_TILT), s = Math.sin(HEAD_TILT);
  return HEAD_POS.x + BALL_IN_JAW.x * c - BALL_IN_JAW.y * s;
})();
const BALL_JAW_Y = (() => {
  const c = Math.cos(HEAD_TILT), s = Math.sin(HEAD_TILT);
  return PLINTH_Y + HEAD_POS.y + BALL_IN_JAW.x * s + BALL_IN_JAW.y * c;
})();
const BALL_R = 0.12;
const FROG_MOUTH_Y = PLINTH_Y + 0.68;
export const MODULE = { FROG_R, BALL_JAW_Y, FROG_MOUTH_Y };

const gold = new THREE.MeshStandardMaterial({ color: '#e0a92a', metalness: 1, roughness: 0.28 });
const goldDark = new THREE.MeshStandardMaterial({ color: '#a8741a', metalness: 1, roughness: 0.4 });
const bronze = new THREE.MeshStandardMaterial({ color: '#7d5a34', metalness: 0.85, roughness: 0.38 });
const bronzeGreen = new THREE.MeshStandardMaterial({ color: '#6e6a3e', metalness: 0.7, roughness: 0.45 });
const ballMat = new THREE.MeshStandardMaterial({ color: '#b07a3c', metalness: 1, roughness: 0.18 });
const black = new THREE.MeshStandardMaterial({ color: '#120a06', roughness: 0.6 });
const stone = new THREE.MeshStandardMaterial({ color: '#2b2220', roughness: 0.8, metalness: 0.1 });
const redFloor = new THREE.MeshStandardMaterial({ color: '#5c1616', roughness: 0.7 });
const wallMat = new THREE.MeshStandardMaterial({ color: '#3d1012', roughness: 0.9, side: THREE.BackSide });
const pillarMat = new THREE.MeshStandardMaterial({ color: '#8a1c1c', roughness: 0.5 });

const jarProfile = [
  [0.0, 0], [1.15, 0], [1.3, 0.12], [1.55, 0.6], [1.76, 1.4], [1.8, 2.0], [1.7, 2.6],
  [1.48, 3.1], [1.2, 3.45], [1.08, 3.6], [1.15, 3.66], [1.12, 3.75], [0.95, 4.05],
  [0.6, 4.3], [0.28, 4.42], [0.2, 4.55], [0.3, 4.68], [0.22, 4.82], [0.0, 4.86],
].map(([x, y]) => new THREE.Vector2(x, y));

const Dragon: React.FC<{ jaw: number; hasBall: boolean }> = ({ jaw, hasBall }) => {
  const neck = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.25, 3.45, 0),
      new THREE.Vector3(1.75, 3.6, 0),
      new THREE.Vector3(2.15, 3.35, 0),
      new THREE.Vector3(2.3, 2.85, 0),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.12, 12, false);
  }, []);
  return (
    <group>
      <mesh geometry={neck} material={gold} />
      {/* sirip punggung */}
      {[0.15, 0.35, 0.55, 0.75].map((t, i) => {
        const p = [1.25 + t * 1.2, 3.62 - Math.max(0, t - 0.4) * 1.2, 0];
        return (
          <mesh key={i} position={[p[0], p[1] + 0.12, 0]} rotation={[0, 0, -0.5 - t]} material={goldDark}>
            <coneGeometry args={[0.05, 0.18, 6]} />
          </mesh>
        );
      })}
      <group position={[HEAD_POS.x, HEAD_POS.y, 0]} rotation={[0, 0, HEAD_TILT]}>
        <mesh material={gold} scale={[1.3, 0.8, 0.85]}>
          <sphereGeometry args={[0.17, 24, 16]} />
        </mesh>
        {/* rahang atas */}
        <mesh position={[0.3, 0.035, 0]} material={gold}>
          <boxGeometry args={[0.46, 0.09, 0.17]} />
        </mesh>
        <mesh position={[0.53, 0.05, 0]} material={gold} scale={[0.9, 0.7, 1.1]}>
          <sphereGeometry args={[0.08, 16, 12]} />
        </mesh>
        {/* surai */}
        {[-0.6, -0.2, 0.2, 0.6].map((a, k) => (
          <mesh key={k} position={[-0.17, 0.02 + a * 0.12, 0]} rotation={[0, 0, 2.6 + a * 0.6]} material={goldDark}>
            <coneGeometry args={[0.05, 0.26, 6]} />
          </mesh>
        ))}
        {[-0.07, 0.07].map((z) => (
          <mesh key={z} position={[0.44, -0.04, z]} rotation={[0, 0, Math.PI]} material={black}>
            <coneGeometry args={[0.018, 0.06, 5]} />
          </mesh>
        ))}
        {/* rahang bawah berengsel */}
        <group position={[0.08, -0.06, 0]} rotation={[0, 0, -jaw]}>
          <mesh position={[0.22, -0.035, 0]} material={goldDark}>
            <boxGeometry args={[0.42, 0.055, 0.15]} />
          </mesh>
        </group>
        {/* mata dan tanduk */}
        {[-0.13, 0.13].map((z) => (
          <group key={z}>
            <mesh position={[0.08, 0.12, z]} material={black}>
              <sphereGeometry args={[0.035, 10, 8]} />
            </mesh>
            <mesh position={[-0.12, 0.17, z * 0.7]} rotation={[z > 0 ? 0.4 : -0.4, 0, 0.9]} material={goldDark}>
              <coneGeometry args={[0.03, 0.4, 6]} />
            </mesh>
          </group>
        ))}
        {hasBall && (
          <mesh position={[BALL_IN_JAW.x, BALL_IN_JAW.y, 0]} material={ballMat}>
            <sphereGeometry args={[BALL_R, 24, 16]} />
          </mesh>
        )}
      </group>
    </group>
  );
};

const Frog: React.FC<{ hasBall: boolean }> = ({ hasBall }) => (
  <group position={[FROG_R, PLINTH_Y, 0]}>
    <mesh position={[0, 0.3, 0]} scale={[1.05, 0.75, 1.15]} material={bronzeGreen}>
      <sphereGeometry args={[0.4, 24, 16]} />
    </mesh>
    <mesh position={[0, 0.55, 0]} scale={[1, 0.75, 1]} material={bronzeGreen}>
      <sphereGeometry args={[0.28, 24, 16]} />
    </mesh>
    <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]} material={bronze}>
      <torusGeometry args={[0.15, 0.04, 10, 24]} />
    </mesh>
    <mesh position={[0, 0.66, 0]} material={black}>
      <cylinderGeometry args={[0.14, 0.14, 0.04, 20]} />
    </mesh>
    {[-0.2, 0.2].map((z) => (
      <group key={z}>
        <mesh position={[0.12, 0.72, z]} material={bronzeGreen}>
          <sphereGeometry args={[0.09, 12, 10]} />
        </mesh>
        <mesh position={[0.17, 0.75, z * 1.08]} material={black}>
          <sphereGeometry args={[0.04, 10, 8]} />
        </mesh>
        <mesh position={[0.28, 0.08, z * 1.3]} scale={[1.4, 0.5, 1]} material={bronzeGreen}>
          <sphereGeometry args={[0.1, 12, 8]} />
        </mesh>
      </group>
    ))}
    {hasBall && (
      <mesh position={[0, 0.68 + 0.04, 0]} material={ballMat}>
        <sphereGeometry args={[BALL_R, 24, 16]} />
      </mesh>
    )}
  </group>
);

const Hall: React.FC = () => (
  <group>
    <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} material={redFloor}>
      <circleGeometry args={[16, 64]} />
    </mesh>
    {/* karpet emas melingkar */}
    <mesh position={[0, 0.0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={goldDark}>
      <ringGeometry args={[3.5, 3.65, 64]} />
    </mesh>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} material={goldDark}>
      <ringGeometry args={[4.6, 4.7, 64]} />
    </mesh>
    <mesh position={[0, 6, 0]} material={wallMat}>
      <cylinderGeometry args={[15, 15, 12, 48, 1, true]} />
    </mesh>
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <group key={i} position={[Math.cos(a) * 13.6, 0, Math.sin(a) * 13.6]}>
          <mesh position={[0, 4, 0]} material={pillarMat}>
            <cylinderGeometry args={[0.45, 0.5, 8, 16]} />
          </mesh>
          <mesh position={[0, 8.1, 0]} material={gold}>
            <cylinderGeometry args={[0.7, 0.5, 0.4, 16]} />
          </mesh>
          <mesh position={[0, 0.2, 0]} material={gold}>
            <cylinderGeometry args={[0.65, 0.7, 0.4, 16]} />
          </mesh>
        </group>
      );
    })}
  </group>
);

export type JarState = {
  dragonBalls: boolean[]; // bola masih di mulut naga
  frogBalls: boolean[]; // bola sudah di mulut katak
  jaw: number[]; // bukaan rahang (rad)
  falling?: { index: number; t: number }; // t 0..1
  placing?: { index: number; t: number }; // bola dipasang dari atas, t 0..1
};

export const defaultJar = (): JarState => ({
  dragonBalls: Array(8).fill(true),
  frogBalls: Array(8).fill(false),
  jaw: Array(8).fill(0.08),
});

const CameraRig: React.FC<{ pos: [number, number, number]; target: [number, number, number]; fov: number }> = ({ pos, target, fov }) => {
  const { camera, scene, gl } = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.background = new THREE.Color('#1c0a0a');
    scene.fog = new THREE.Fog('#1c0a0a', 12, 26);
  }, [gl, scene]);
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = fov;
    cam.position.set(...pos);
    cam.lookAt(...target);
    cam.updateProjectionMatrix();
  });
  return null;
};

const radial = (i: number, r: number, y: number): [number, number, number] => {
  const a = (i * Math.PI) / 4;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
};

export const modulePoint = radial;

export const Jar3D: React.FC<{
  state: JarState;
  cam: { pos: [number, number, number]; target: [number, number, number]; fov?: number };
}> = ({ state, cam }) => {
  const { width, height } = useVideoConfig();
  const fallPos = state.falling
    ? (() => {
        const t = state.falling.t;
        const y = BALL_JAW_Y + (FROG_MOUTH_Y + 0.04 - BALL_JAW_Y) * t * t;
        return radial(state.falling.index, FROG_R, y);
      })()
    : null;
  const placePos = state.placing
    ? (() => {
        const t = state.placing.t;
        const r = FROG_R + 0.9 * (1 - t);
        const y = BALL_JAW_Y + 0.5 * (1 - t) * (1 - t);
        return radial(state.placing.index, r, y);
      })()
    : null;
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov: 40, near: 0.05, far: 80 }}>
      <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov ?? 40} />
      <ambientLight intensity={0.35} color="#ffd9b0" />
      <directionalLight position={[5, 9, 4]} intensity={2.2} color="#ffe2b8" />
      <directionalLight position={[-6, 4, -5]} intensity={1.0} color="#ff7a4a" />
      <pointLight position={[0, 3, 6]} intensity={14} distance={14} color="#ffcf8a" />
      <Hall />
      <mesh position={[0, PLINTH_Y / 2, 0]} material={stone}>
        <cylinderGeometry args={[3.3, 3.4, PLINTH_Y, 64]} />
      </mesh>
      <group position={[0, PLINTH_Y, 0]}>
        <mesh material={bronze}>
          <latheGeometry args={[jarProfile, 64]} />
        </mesh>
        {[0.55, 2.25, 3.62].map((y, i) => {
          const r = i === 0 ? 1.6 : i === 1 ? 1.76 : 1.12;
          return (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
              <torusGeometry args={[r, 0.045, 10, 80]} />
            </mesh>
          );
        })}
      </group>
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i} rotation={[0, (-i * Math.PI) / 4, 0]}>
          <group position={[0, PLINTH_Y, 0]}><Dragon jaw={state.jaw[i]} hasBall={state.dragonBalls[i] && !(state.placing && state.placing.index === i)} /></group>
          <Frog hasBall={state.frogBalls[i]} />
        </group>
      ))}
      {fallPos && (
        <mesh position={fallPos} material={ballMat}>
          <sphereGeometry args={[BALL_R, 24, 16]} />
        </mesh>
      )}
      {placePos && (
        <mesh position={placePos} material={ballMat}>
          <sphereGeometry args={[BALL_R, 24, 16]} />
        </mesh>
      )}
    </ThreeCanvas>
  );
};
