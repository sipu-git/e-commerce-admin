import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashBoard from './Pages/DashBoard';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="/dashboard/*" element={<DashBoard />} />
      </Routes>
    </Router>
  );
};

export default App;
