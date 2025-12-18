import { useState, useEffect, useRef, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  useTexture,
} from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  RapierRigidBody,
} from "@react-three/rapier";

const imageUrls = [
  "/images/solidity.png",
  "/images/ethereum.png",
  "/images/blockchain.png",
  "/images/cybersecurity.png",
  "/images/smart-contract.png",
  "/images/html.png",
  "/images/css.png",
  "/images/javascript.webp",
  "/images/typescript.webp",
  "/images/react2.webp",
  "/images/node2.webp",
  "/images/firebase.png",
  "/images/ethers.png",
  "/images/hardhat.png",
  "/images/metamask.png",
  "/images/eip712.png",
  "/images/git.png",
  "/images/github_sphere.png",
  "/images/linux.png",
  "/images/vscode.png",
];

const sphereGeometry = new THREE.SphereGeometry(1, 48, 48);

const spheres = [...Array(40)].map(() => ({
  scale: [0.7, 0.9, 1, 1.1, 1.2][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  texture: THREE.Texture;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  texture,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const translation = api.current?.translation();
    if (!translation) return;

    const impulse = vec
      .copy(translation)
      .normalize()
      .multiply(
        new THREE.Vector3(
          -60 * delta * scale,
          -180 * delta * scale,
          -60 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={1}
      angularDamping={0.5}
      friction={0.2}
      position={[r(15), r(15) - 20, r(15) - 5]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
      >
        <meshPhysicalMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={1.5}
          metalness={0.1}
          roughness={0.2}
          clearcoat={1}
          reflectivity={0.8}
          color="#ffffff"
        />
      </mesh>
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[3]} />
    </RigidBody>
  );
}

const TechContent = ({ isActive }: { isActive: boolean }) => {
  // Use a safer way to handle texture loading
  const textures = useTexture(imageUrls);

  useEffect(() => {
    if (textures) {
      textures.forEach((tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
      });
    }
  }, [textures]);

  return (
    <Physics gravity={[0, 0, 0]}>
      <Pointer isActive={isActive} />
      {spheres.map((props, i) => (
        <SphereGeo
          key={i}
          {...props}
          texture={textures[i % textures.length]}
          isActive={isActive}
        />
      ))}
    </Physics>
  );
};

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const workSection = document.getElementById("work");
      if (workSection) {
        const threshold = workSection.getBoundingClientRect().top;
        setIsActive(scrollY > threshold);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="techstack">
      <h2> My Core Techstack</h2>

      <Canvas
        shadows={false}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          stencil: false,
          depth: true,
          antialias: false,
          powerPreference: "high-performance"
        }}
        camera={{ position: [0, 0, 20], fov: 35, near: 1, far: 100 }}
        onCreated={(state) => {
          state.gl.toneMapping = THREE.ACESFilmicToneMapping;
          state.gl.toneMappingExposure = 1.2;
        }}
        className="tech-canvas"
        style={{ position: 'relative', zIndex: 2 }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[15, 15, 15]} intensity={2} color="#ffffff" />
        <Suspense fallback={null}>
          <TechContent isActive={isActive} />
          <Environment preset="city" />
        </Suspense>
        {/* N8AO is expensive, reducing radius/intensity or removing if critical lag persists */}
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#000000" aoRadius={0.5} intensity={0.8} screenSpaceRadius={true} halfRes={true} quality="low" />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
