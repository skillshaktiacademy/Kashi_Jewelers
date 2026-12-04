import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Sparkles, Sliders, ShieldCheck, Check, Eye } from 'lucide-react';
import { useJewellery } from '../../context/JewelleryContext';

export const ThreeJewelleryViewer = () => {
  const containerRef = useRef(null);
  const { createShowroomRequest } = useJewellery();

  // Customization States
  const [metalType, setMetalType] = useState('yellowGold'); // 'yellowGold' | 'roseGold' | 'platinum'
  const [gemType, setGemType] = useState('diamond'); // 'diamond' | 'emerald' | 'ruby' | 'sapphire'
  const [caratSize, setCaratSize] = useState(2.5);
  const [isRotating, setIsRotating] = useState(true);
  const [requestBooked, setRequestBooked] = useState(false);

  // References to 3D objects to update materials dynamically
  const sceneRef = useRef(null);
  const ringGroupRef = useRef(null);
  const metalMeshesRef = useRef([]);
  const gemMeshRef = useRef(null);
  const haloGemsRef = useRef([]);
  const rendererRef = useRef(null);

  // Material definition presets
  const METALS = {
    yellowGold: {
      name: '22K Imperial Yellow Gold',
      color: 0xE5C483,
      metalness: 0.95,
      roughness: 0.15,
      clearcoat: 0.8,
      priceMultiplier: 1.0,
      badgeColor: '#E5C483'
    },
    roseGold: {
      name: '18K Crown Rose Gold',
      color: 0xE7A189,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.7,
      priceMultiplier: 0.92,
      badgeColor: '#E7A189'
    },
    platinum: {
      name: '950 Pure Platinum',
      color: 0xE2E8F0,
      metalness: 0.98,
      roughness: 0.1,
      clearcoat: 1.0,
      priceMultiplier: 1.35,
      badgeColor: '#E2E8F0'
    }
  };

  const GEMSTONES = {
    diamond: {
      name: 'D-Flawless Natural Diamond',
      color: 0xF8FAFC,
      emissive: 0x112233,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.95,
      ior: 2.42, // diamond index of refraction
      basePricePerCarat: 185000,
      badgeBg: 'bg-blue-50 text-blue-900'
    },
    emerald: {
      name: 'Royal Zambian Emerald',
      color: 0x059669,
      emissive: 0x022c22,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.85,
      ior: 1.58,
      basePricePerCarat: 140000,
      badgeBg: 'bg-emerald-900/40 text-emerald-300'
    },
    ruby: {
      name: 'Burmese Pigeon-Blood Ruby',
      color: 0xBE123C,
      emissive: 0x4c0519,
      roughness: 0.07,
      metalness: 0.15,
      transmission: 0.88,
      ior: 1.77,
      basePricePerCarat: 165000,
      badgeBg: 'bg-rose-900/40 text-rose-300'
    },
    sapphire: {
      name: 'Kashmiri Royal Blue Sapphire',
      color: 0x1D4ED8,
      emissive: 0x172554,
      roughness: 0.06,
      metalness: 0.15,
      transmission: 0.9,
      ior: 1.76,
      basePricePerCarat: 155000,
      badgeBg: 'bg-blue-900/40 text-blue-300'
    }
  };

  // Compute live price estimate
  const estimatedPrice = Math.round(
    (GEMSTONES[gemType].basePricePerCarat * caratSize + 48000) * METALS[metalType].priceMultiplier
  );

  // Initialize Three.js scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 1.2, 5.2);
    camera.lookAt(0, 0, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    container.replaceChildren(renderer.domElement);

    // 4. Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 3.5);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd4e4ff, 2.0);
    fillLight.position.set(-5, 3, 2);
    scene.add(fillLight);

    const rimGoldLight = new THREE.DirectionalLight(0xe5c483, 3.0);
    rimGoldLight.position.set(0, -4, -4);
    scene.add(rimGoldLight);

    // 5. Build 3D Luxury Solitaire Ring
    const ringGroup = new THREE.Group();
    ringGroupRef.current = ringGroup;
    metalMeshesRef.current = [];
    haloGemsRef.current = [];

    // Metal Material
    const metalMat = new THREE.MeshPhysicalMaterial({
      color: METALS[metalType].color,
      metalness: METALS[metalType].metalness,
      roughness: METALS[metalType].roughness,
      clearcoat: METALS[metalType].clearcoat,
      reflectivity: 1.0,
    });

    // Ring Band (Torus)
    const bandGeo = new THREE.TorusGeometry(1.35, 0.18, 36, 72);
    const bandMesh = new THREE.Mesh(bandGeo, metalMat);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.castShadow = true;
    bandMesh.receiveShadow = true;
    ringGroup.add(bandMesh);
    metalMeshesRef.current.push(bandMesh);

    // Gem Head Bridge / Collet
    const crownBridgeGeo = new THREE.CylinderGeometry(0.55, 0.35, 0.45, 16);
    const crownBridge = new THREE.Mesh(crownBridgeGeo, metalMat);
    crownBridge.position.set(0, 1.4, 0);
    ringGroup.add(crownBridge);
    metalMeshesRef.current.push(crownBridge);

    // 6-Prongs Crown
    const prongGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.7, 8);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI * 2) / 6;
      const prong = new THREE.Mesh(prongGeo, metalMat);
      prong.position.set(
        Math.cos(angle) * 0.48,
        1.62,
        Math.sin(angle) * 0.48
      );
      prong.rotation.z = -Math.cos(angle) * 0.15;
      prong.rotation.x = Math.sin(angle) * 0.15;
      ringGroup.add(prong);
      metalMeshesRef.current.push(prong);
    }

    // Main Center Gemstone (Cut Solitaire Octahedron / Polyhedron)
    const gemGeo = new THREE.IcosahedronGeometry(0.55 * (caratSize / 2), 1);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: GEMSTONES[gemType].color,
      emissive: GEMSTONES[gemType].emissive,
      roughness: GEMSTONES[gemType].roughness,
      metalness: GEMSTONES[gemType].metalness,
      transmission: GEMSTONES[gemType].transmission,
      ior: GEMSTONES[gemType].ior,
      thickness: 1.2,
      transparent: true,
      opacity: 0.96,
      reflectivity: 0.98
    });
    const mainGem = new THREE.Mesh(gemGeo, gemMat);
    mainGem.position.set(0, 1.7, 0);
    mainGem.rotation.y = Math.PI / 4;
    ringGroup.add(mainGem);
    gemMeshRef.current = mainGem;

    // Micro Pave Accent Diamonds on the Band Shoulders
    const paveGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const paveMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      ior: 2.4
    });

    for (let j = 0; j < 12; j++) {
      const angle = (j - 6) * 0.1;
      const paveL = new THREE.Mesh(paveGeo, paveMat);
      paveL.position.set(Math.sin(angle) * 1.35, 1.25 - Math.abs(angle) * 0.5, Math.cos(angle) * 0.12);
      ringGroup.add(paveL);
      haloGemsRef.current.push(paveL);
    }

    // Center & position entire group
    ringGroup.position.set(0, -0.2, 0);
    ringGroup.rotation.x = 0.35;
    ringGroup.rotation.y = 0.5;
    scene.add(ringGroup);

    // Mouse Drag Rotation
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };

    const handlePointerDown = (e) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      if (!isDragging || !ringGroupRef.current) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;

      ringGroupRef.current.rotation.y += deltaX * 0.01;
      ringGroupRef.current.rotation.x += deltaY * 0.01;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isRotating && ringGroupRef.current && !isDragging) {
        ringGroupRef.current.rotation.y += 0.007;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight || 450;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  // Update materials when metalType changes
  useEffect(() => {
    const metalConfig = METALS[metalType];
    metalMeshesRef.current.forEach(mesh => {
      if (mesh && mesh.material) {
        mesh.material.color.setHex(metalConfig.color);
        mesh.material.metalness = metalConfig.metalness;
        mesh.material.roughness = metalConfig.roughness;
        mesh.material.needsUpdate = true;
      }
    });
  }, [metalType]);

  // Update center gemstone material & scale when gemType / caratSize changes
  useEffect(() => {
    if (gemMeshRef.current && gemMeshRef.current.material) {
      const gemConfig = GEMSTONES[gemType];
      gemMeshRef.current.material.color.setHex(gemConfig.color);
      gemMeshRef.current.material.emissive.setHex(gemConfig.emissive);
      gemMeshRef.current.material.roughness = gemConfig.roughness;
      gemMeshRef.current.material.ior = gemConfig.ior;
      gemMeshRef.current.material.transmission = gemConfig.transmission;
      gemMeshRef.current.material.needsUpdate = true;

      // Scale gem geometry with carat weight
      const scale = 0.75 + (caratSize / 2.5) * 0.45;
      gemMeshRef.current.scale.set(scale, scale, scale);
    }
  }, [gemType, caratSize]);

  const handleBoutiqueConsultation = () => {
    createShowroomRequest({
      product: {
        id: `GJ-3D-${gemType.toUpperCase()}`,
        name: `Custom 3D Solitaire (${caratSize} ct ${GEMSTONES[gemType].name} in ${METALS[metalType].name})`,
        sku: `GJ-BESPOKE-${caratSize}CT`,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop',
        price: estimatedPrice
      },
      customerName: 'High Jewellery Client',
      counter: 'VIP Bespoke Salon',
      notes: `Configured 3D ring with ${caratSize}ct ${GEMSTONES[gemType].name} and ${METALS[metalType].name}.`
    });
    setRequestBooked(true);
    setTimeout(() => setRequestBooked(false), 4000);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#191920] via-[#121216] to-[#0A0A0C] border border-luxury-gold-muted/30 shadow-2xl p-6 lg:p-10">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold-champagne/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: 3D Canvas Studio */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs uppercase tracking-widest font-semibold text-luxury-gold-champagne">
                Three.js Real-Time 3D Engine
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRotating(!isRotating)}
                className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all ${
                  isRotating
                    ? 'bg-luxury-gold-champagne/20 text-luxury-gold-champagne border-luxury-gold-champagne/40'
                    : 'bg-luxury-black/60 text-luxury-ivory-muted border-luxury-gold-muted/20 hover:text-luxury-ivory'
                }`}
                title="Toggle Auto-Rotation"
              >
                <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                <span>Auto-Spin</span>
              </button>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl bg-gradient-to-b from-[#1c1c24] to-[#0f0f13] border border-luxury-gold-muted/20 overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing">
            <div ref={containerRef} className="w-full h-full" />

            {/* Instruction tooltip */}
            <div className="absolute bottom-3 left-4 px-3 py-1.5 rounded-lg bg-luxury-black/80 backdrop-blur-md border border-luxury-gold-muted/30 text-[11px] text-luxury-ivory-soft/80 flex items-center gap-2 pointer-events-none">
              <Sparkles className="w-3.5 h-3.5 text-luxury-gold-champagne" />
              Click & drag to inspect 360° facets & prongs
            </div>
          </div>
        </div>

        {/* Right: Studio Customizer Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-luxury-gold-base/15 text-luxury-gold-champagne border border-luxury-gold-base/30 inline-block mb-2">
              Bespoke Atelier Simulator
            </span>
            <h3 className="font-serif text-3xl font-bold text-luxury-ivory leading-tight">
              Design Your Imperial Solitaire
            </h3>
            <p className="text-sm text-luxury-ivory-muted mt-2 font-sans">
              Interact with real-time refraction, adjust metals, choose natural gemstones, and experience Gupta Jewellers' bespoke craftsmanship.
            </p>
          </div>

          {/* Metal Selector */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block">
              1. Select Metal Alloy
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(METALS).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setMetalType(key)}
                  className={`p-2.5 rounded-xl border text-left transition-all relative ${
                    metalType === key
                      ? 'bg-luxury-gold-champagne/15 border-luxury-gold-champagne text-luxury-ivory shadow-luxury-glow'
                      : 'bg-luxury-black/40 border-luxury-gold-muted/20 text-luxury-ivory-muted hover:border-luxury-gold-muted/50'
                  }`}
                >
                  <div 
                    className="w-4 h-4 rounded-full mb-1.5 border border-white/20 shadow-sm"
                    style={{ backgroundColor: `#${config.color.toString(16).padStart(6, '0')}` }}
                  />
                  <div className="text-xs font-medium leading-tight text-luxury-ivory">
                    {key === 'yellowGold' ? '22K Gold' : key === 'roseGold' ? '18K Rose' : 'Platinum'}
                  </div>
                  {metalType === key && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-luxury-gold-champagne" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Gemstone Selector */}
          <div className="space-y-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-luxury-gold-muted block">
              2. Select Center Gemstone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(GEMSTONES).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setGemType(key)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                    gemType === key
                      ? 'bg-luxury-gold-champagne/15 border-luxury-gold-champagne text-luxury-ivory'
                      : 'bg-luxury-black/40 border-luxury-gold-muted/20 text-luxury-ivory-muted hover:border-luxury-gold-muted/50'
                  }`}
                >
                  <div 
                    className="w-5 h-5 rounded-full shrink-0 shadow-inner border border-white/30"
                    style={{ backgroundColor: `#${config.color.toString(16).padStart(6, '0')}` }}
                  />
                  <div className="overflow-hidden">
                    <div className="text-xs font-medium text-luxury-ivory truncate">{config.name.split(' ')[0]}</div>
                    <div className="text-[10px] text-luxury-ivory-muted truncate">{config.name.split(' ').slice(1).join(' ')}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Carat Size Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-luxury-gold-muted">
                3. Center Carat Weight
              </span>
              <span className="font-serif text-base font-bold text-luxury-gold-champagne">
                {caratSize.toFixed(2)} Carats
              </span>
            </div>
            <input
              type="range"
              min="1.0"
              max="4.0"
              step="0.25"
              value={caratSize}
              onChange={(e) => setCaratSize(parseFloat(e.target.value))}
              className="w-full accent-luxury-gold-champagne h-1.5 bg-luxury-charcoal rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-luxury-ivory-muted/70">
              <span>1.0 ct</span>
              <span>2.0 ct</span>
              <span>3.0 ct</span>
              <span>4.0 ct</span>
            </div>
          </div>

          {/* Dynamic Price & Booking */}
          <div className="pt-4 border-t border-luxury-gold-muted/20">
            <div className="flex items-baseline justify-between mb-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-luxury-ivory-muted block">
                  Estimated Atelier Value
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-luxury-gold-champagne">
                  ₹{estimatedPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="text-right text-[11px] text-luxury-ivory-soft/80 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-luxury-gold-champagne" />
                GIA / IGI Sealed
              </div>
            </div>

            <button
              onClick={handleBoutiqueConsultation}
              className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg ${
                requestBooked
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-luxury-gold-antique via-luxury-gold-champagne to-luxury-gold-base text-luxury-black hover:opacity-95'
              }`}
            >
              {requestBooked ? (
                <>
                  <Check className="w-4 h-4" />
                  Bespoke Request Sent to Showroom Manager!
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Request to View This Design in Showroom
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

