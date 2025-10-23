// src/routes/AppRoutes.jsx
import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '../Layout/Layout';
import Launcher from '../pages/Launcher/Launcher';

export const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Launcher />} />
        </Route>
      </Routes>
    </Router>
  );
};
