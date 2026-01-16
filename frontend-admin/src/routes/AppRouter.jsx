import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { LoginPage } from "../pages/LoginPage";
import { AdminLayout } from "../components/layout/AdminLayout";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path = "/admin" element = {<AdminLayout />}>  
        <Route index element={<h2>Bienvenido al Panel</h2>} />
        <Route path = "users" element={<h2>AUI IRAN LOS USUARIOS</h2>}></Route>
      </Route>
    </Routes>
  );
};
