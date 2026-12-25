import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Auth from './pages/Auth';
import AddProperty from './pages/AddProperty';
import { OwnerDashboard,TenantDashboard,AdminDashboard } from './pages/Dashboards';

export default function App(){return <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/properties" element={<Properties/>}/>
  <Route path="/properties/:id" element={<PropertyDetails/>}/>
  <Route path="/login" element={<Auth/>}/>
  <Route path="/register" element={<Auth/>}/>
  <Route path="/add-property" element={<AddProperty/>}/>
  <Route path="/owner" element={<OwnerDashboard/>}/>
  <Route path="/tenant" element={<TenantDashboard/>}/>
  <Route path="/admin" element={<AdminDashboard/>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
</Routes>}
