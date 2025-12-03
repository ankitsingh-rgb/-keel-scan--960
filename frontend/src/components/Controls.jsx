import React, { useEffect } from 'react';

const Controls = ({ camera, domElement }) => {
  useEffect(() => {
    if (!camera || !domElement) return;

    const handleMouseMove = (e) => {
      if (e.buttons !== 1) return;
      const deltaX = e.movementX * 0.005;
      const deltaY = e.movementY * 0.005;
      camera.rotation.y -= deltaX;
      camera.rotation.x -= deltaY;
    };

    const handleWheel = (e) => {
      camera.position.z += e.deltaY * 0.01;
    };

    domElement.addEventListener('mousemove', handleMouseMove);
    domElement.addEventListener('wheel', handleWheel);

    return () => {
      domElement.removeEventListener('mousemove', handleMouseMove);
      domElement.removeEventListener('wheel', handleWheel);
    };
  }, [camera, domElement]);

  return null;
};

export default Controls;