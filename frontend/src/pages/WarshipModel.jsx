import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import ThreeJSLoader from '../components/ThreeJSLoader';
import WarshipScene from '../components/WarshipScene';
import Controls from '../components/Controls';
import LoadingIndicator from '../components/LoadingIndicator';

const WarshipModel = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 10;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    setLoading(false);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Interactive 3D Warship Model</h1>
        <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden shadow-2xl bg-black/30 backdrop-blur-md border border-white/10">
          {loading && (
            <div className="absolute inset-0 z-10">
              <LoadingIndicator />
            </div>
          )}
          <div ref={mountRef} className="w-full h-full" />
          <WarshipScene sceneRef={sceneRef} />
          <Controls camera={cameraRef.current} domElement={rendererRef.current?.domElement} />
        </div>
        <div className="mt-6 text-center text-sm text-white/70">
          Use mouse to rotate • Scroll to zoom
        </div>
      </div>
    </div>
  );
};

export default WarshipModel;