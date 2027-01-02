import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, Environment, Sparkles } from '@react-three/drei';
import { Jugnu } from '@/components/ol/Jugnu';
import { Slab, Wave, toneOrder, tones } from '@/components/ol/bits';
import * as THREE from 'three';
import dragonGlb from '@/assets/chinese_dragon_with_skeletal_animation.glb';

// Preload the model
useGLTF.preload(dragonGlb);

function DragonModel() {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(dragonGlb);
  const { actions } = useAnimations(animations, group);

  // Play animation if available
  useEffect(() => {
    if (actions && animations.length > 0) {
       // Play the first animation (usually the main loop)
       const action = actions[animations[0].name];
       if (action) {
           action.reset().fadeIn(0.5).play();
           // Slow down animation significantly
           action.timeScale = 0.6;
       }
    }
  }, [actions, animations]);

  useFrame((state) => {
    if (!group.current) return;

    // Time factor - slowed down
    const t = state.clock.getElapsedTime() * 0.4;

    // "In and out of page" movement (Z-axis) - slower oscillation
    const depth = Math.sin(t * 0.5) * 6 - 2;

    // Autonomous Wandering (Figure 8 / Lissajous pattern)
    // Kept inside the tile
    const targetX = Math.sin(t * 0.6) * 5;
    const targetY = Math.sin(t * 1.3) * 1.6; // Vertical wandering

    // Smoothly update position
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.02);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.02);

    // Apply depth
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, depth, 0.02);

    // Rotation logic
    // Look ahead logic
    const dx = 0.6 * Math.cos(t * 0.6) * 5; // approx velocity X
    const dy = 1.3 * Math.cos(t * 1.3) * 1.6; // approx velocity Y

    // Calculate target angle based on velocity
    const targetRotationY = Math.atan2(dx, 10); // Dampen look angle
    const targetRotationX = -Math.atan2(dy, 10);

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotationY + (targetX * 0.1), 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotationX, 0.05);

    // Add some "swimming" rotation
    group.current.rotation.z = Math.sin(t * 2) * 0.1;
  });

  return (
    <group ref={group} dispose={null}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

const Lights = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            {/* Colorful Lights to make it "colorful" and illuminate the skeleton */}
            <pointLight position={[10, 10, 10]} color="#7b4fc4" intensity={500} distance={50} />
            <pointLight position={[-10, -10, -10]} color="#2fa36b" intensity={500} distance={50} />
            <pointLight position={[0, 10, -10]} color="#ffc53d" intensity={400} distance={50} />
            <spotLight position={[0, 0, 20]} angle={0.5} penumbra={1} intensity={200} color="white" />
        </>
    )
}

const DragonPage = () => {
    return (
        <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-10 md:pt-12">
            <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <span className="tag bg-t-peach text-a-orange">Playground · three.js</span>
                    <h1 className="mt-4 font-display font-black leading-[1.04] text-[clamp(2.3rem,6vw,4.2rem)]">
                        Here be a <Slab>dragon</Slab>
                    </h1>
                    <p className="mt-3 max-w-xl text-ink2 md:text-lg">
                        A rigged 3D dragon on a wandering flight path, rendered in the browser with React Three Fiber. No reason. It's just fun.
                    </p>
                </div>
                <Jugnu mood="wow" className="h-24 w-auto" title="Jugnu the firefly, watching the dragon" />
            </header>

            <div className="tile h-[62svh] min-h-[380px] bg-night ring-1 ring-cream/10" data-lenis-prevent>
                <Canvas shadows camera={{ position: [0, 0, 14], fov: 50 }}>
                    <Suspense fallback={null}>
                        <Lights />
                        <DragonModel />
                        <Environment preset="night" />
                        <Sparkles count={150} scale={20} size={5} speed={0.4} opacity={0.6} color="#ffc53d" />
                    </Suspense>
                </Canvas>
                <span className="tag pointer-events-none absolute left-4 top-4 bg-cream/15 text-cream backdrop-blur">Live render</span>
                <span className="pointer-events-none absolute bottom-4 right-5 font-mono text-[11px] text-cream/60">chinese_dragon.glb · skeletal animation</span>
            </div>

            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                    ["Flight path", "A Lissajous curve on X and Y, with a slow sine on depth so it swims toward and away from you."],
                    ["Lighting", "Three coloured point lights and a spot, over a night environment map for the reflections."],
                    ["Animation", "The model's own skeletal loop, slowed to 0.6x so the body reads as weight, not jitter."],
                ].map(([title, text], i) => {
                    const t = tones[toneOrder[i]];
                    return (
                        <li key={title} className={`tile ${t.tile} p-6`}>
                            <Wave className={`right-0 top-0 w-24 ${t.blob}`} />
                            <h2 className={`eyebrow ${t.text}`}>{title}</h2>
                            <p className="mt-3 leading-relaxed">{text}</p>
                        </li>
                    );
                })}
            </ul>
        </main>
    );
};

export default DragonPage;
