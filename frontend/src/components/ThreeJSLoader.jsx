import React, { useEffect, useRef } from 'react';

const ThreeJSLoader = ({ onLoad }) => {
  const loaderRef = useRef(null);

  useEffect(() => {
    if (onLoad) {
      onLoad();
    }
  }, [onLoad]);

  return null;
};

export default ThreeJSLoader;