import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportIssue from './pages/ReportIssue';
import ComplaintsList from './pages/ComplaintsList';
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10, borderBottom: '1px solid #ccc', marginBottom: 20 }}>
        <Link to="/report" style={{ marginRight: 15 }}>Report Issue</Link>
        <Link to="/complaints" style={{ marginRight: 15 }}>All Complaints</Link>
        <Link to="/dashboard" style={{ marginRight: 15 }}>Staff Dashboard</Link>
        <Link to="/login" style={{ marginRight: 15 }}>Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/map" style={{ marginRight: 15 }}>Map</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/complaints" element={<ComplaintsList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/map" element={<MapView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;