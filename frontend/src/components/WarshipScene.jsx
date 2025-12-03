import React, { useEffect } from 'react';
import * as THREE from 'three';

const WarshipScene = ({ sceneRef }) => {
  useEffect(() => {
    if (!sceneRef?.current) return;

    const geometry = new THREE.BoxGeometry(2, 0.5, 6);
    const material = new THREE.MeshStandardMaterial({ color: 0x555555 });
    const warship = new THREE.Mesh(geometry, material);
    sceneRef.current.add(warship);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    sceneRef.current.add(light);
    sceneRef.current.add(new THREE.AmbientLight(0x404040));
  }, [sceneRef]);

  return null;
};

export default WarshipScene;