import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WarshipModel from '@pages/WarshipModel';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WarshipModel />} />
    </Routes>
  );
}