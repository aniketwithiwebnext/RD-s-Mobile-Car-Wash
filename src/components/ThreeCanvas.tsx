import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollYRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create scene, camera, and transparent WebGL renderer
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Setup High-Gloss Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x38bdf8, 2.5); // Warm cyan laser light
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5); // Back edge light
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const bottomGlow = new THREE.PointLight(0x0ea5e9, 4, 10); // Neon blue glow from below
    bottomGlow.position.set(0, -2, 0);
    scene.add(bottomGlow);

    // Create Stylized Futuristic Vehicle Group
    const vehicleGroup = new THREE.Group();

    // 1. Sleek Aerodynamic Body Frame
    const bodyGeom = new THREE.CapsuleGeometry(0.8, 2.2, 8, 32);
    bodyGeom.rotateZ(Math.PI / 2); // Make it horizontal
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x111827, // Metallic dark gunmetal carbon
      metalness: 0.95,
      roughness: 0.15
    });
    const mainBody = new THREE.Mesh(bodyGeom, bodyMat);
    vehicleGroup.add(mainBody);

    // 2. Futuristic Aero-Fin Cabin/Glass Shield
    const glassGeom = new THREE.CapsuleGeometry(0.5, 1.1, 4, 16);
    glassGeom.rotateZ(Math.PI / 2);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, // Glowing Blue Glass
      emissive: 0x0284c7,
      metalness: 0.2,
      roughness: 0.05,
      transparent: true,
      opacity: 0.7,
      wireframe: false
    });
    const glassCabin = new THREE.Mesh(glassGeom, glassMat);
    glassCabin.position.set(0, 0.4, 0.2); // Position on top of the chassis
    vehicleGroup.add(glassCabin);

    // 3. Four Glowing Rims / Wheels
    const wheels: THREE.Mesh[] = [];
    const wheelGeom = new THREE.CylinderGeometry(0.45, 0.45, 0.25, 24);
    wheelGeom.rotateX(Math.PI / 2); // Align cylinders as rolling wheels
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x070913,
      metalness: 0.7,
      roughness: 0.4
    });

    const rimGeom = new THREE.TorusGeometry(0.35, 0.08, 8, 24);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      metalness: 0.9,
      roughness: 0.05
    });

    const wheelPositions = [
      [-1.1, -0.4, 0.75],  // Front Left
      [-1.1, -0.4, -0.75], // Front Right
      [1.1, -0.4, 0.75],   // Back Left
      [1.1, -0.4, -0.75]   // Back Right
    ];

    wheelPositions.forEach((pos) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(pos[0], pos[1], pos[pos.length - 1]);

      // Outer rubber tire
      const tire = new THREE.Mesh(wheelGeom, wheelMat);
      wGroup.add(tire);

      // Neon Rim decoration
      const rim = new THREE.Mesh(rimGeom, rimMat);
      rim.rotation.y = Math.PI / 2;
      wGroup.add(rim);

      vehicleGroup.add(wGroup);
      wheels.push(tire); // Save references to spin them in animation
    });

    scene.add(vehicleGroup);

    // 4. Dynamic Water/Wash Spray Jet Particles
    const particleCount = 120;
    const particlesGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speedsArr = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Sprays randomly around the car chassis
      positions[i * 3] = (Math.random() - 0.5) * 6; // X
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3 - 0.5; // Y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4; // Z
      speedsArr[i] = 0.01 + Math.random() * 0.03; // Random falling speed
    }

    particlesGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const jetParticles = new THREE.Points(particlesGeom, particlesMat);
    scene.add(jetParticles);

    // Initial scale and layout
    vehicleGroup.position.set(1.5, 0.3, 0);
    vehicleGroup.rotation.set(0.15, -Math.PI / 6, 0);

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      // Standardize to range [-1, 1]
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
      scrollYRef.current = window.scrollY / maxScroll;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Spin Wheels and bob the car body like a real vehicle suspension suspension
      wheels.forEach((w) => {
        w.rotation.z -= 0.05; // Simulate forward roll
      });
      vehicleGroup.position.y = 0.3 + Math.sin(elapsedTime * 2) * 0.05;

      // Animate Water Suds Particle misting
      const posAttr = jetParticles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let px = posAttr.getX(i);
        let py = posAttr.getY(i);
        let pz = posAttr.getZ(i);

        // Blow suds backward along X, recycle if offscreen
        px -= speedsArr[i] * 1.5;
        py += Math.sin(elapsedTime + i) * 0.005; // slight wave bobbing
        
        if (px < -3.5) {
          px = 3.5;
          py = (Math.random() - 0.5) * 2;
          pz = (Math.random() - 0.5) * 3;
        }

        posAttr.setX(i, px);
        posAttr.setY(i, py);
        posAttr.setZ(i, pz);
      }
      posAttr.needsUpdate = true;

      // Scroll Trigger Positions (Interpolation based on Section Scroll depth)
      const curScroll = scrollYRef.current;
      
      // Target position adjusts dynamically based on page scroll depth:
      // Hero: Car sits on the right.
      // Services/Middle: Car floats centered or shifts closer to detail items.
      // Footer/Contact: Car faces profile.
      let targetX = 1.3 - curScroll * 3.0; // Slides from right to left
      let targetZ = 0 - curScroll * 1.0; 
      let targetRotationY = -Math.PI / 4 + curScroll * Math.PI; // Rotates beautifully
      let targetRotationX = 0.15 + (mouseRef.current.y * 0.15); // Mouse micro tilt
      let targetRotationZ = mouseRef.current.x * 0.1; // Mouse steer

      // Soft, spring-like lerping for professional motion
      vehicleGroup.position.x += (targetX - vehicleGroup.position.x) * 0.08;
      vehicleGroup.position.z += (targetZ - vehicleGroup.position.z) * 0.08;
      vehicleGroup.rotation.y += (targetRotationY - vehicleGroup.rotation.y) * 0.08;
      vehicleGroup.rotation.x += (targetRotationX - vehicleGroup.rotation.x) * 0.08;
      vehicleGroup.rotation.z += (targetRotationZ - vehicleGroup.rotation.z) * 0.08;

      // Micro drifting of lighting
      bottomGlow.position.x = vehicleGroup.position.x;
      bottomGlow.position.z = vehicleGroup.position.z;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up connections on unmount to prevent memory leaks and thread hanging
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      
      // Dispose Geometries and Materials
      bodyGeom.dispose();
      bodyMat.dispose();
      glassGeom.dispose();
      glassMat.dispose();
      wheelGeom.dispose();
      wheelMat.dispose();
      rimGeom.dispose();
      rimMat.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      className="absolute inset-0 pointer-events-none z-10 select-none overflow-hidden" 
      style={{ mixBlendMode: "screen" }}
    >
      <div ref={containerRef} className="w-full h-full" id="threejs-container" />
    </div>
  );
};
