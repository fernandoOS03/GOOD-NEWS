import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { LoginPage } from "../pages/LoginPage";
import { AdminLayout } from "../components/layout/AdminLayout";
import { CreateEvento } from "../features/Eventos/pages/EventoCreate";
import { EventosList } from "../features/Eventos/pages/EventoList";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path = "/admin" element = {<AdminLayout />}>  
        <Route index element={<h2>Bienvenido al Panel</h2>} />
        <Route path = "dashboard" element={<h2>Bienvenido al Dashboard</h2>}/>
        <Route path = "noticias" element={<h2>Aqui iran las noticias</h2>}></Route>
        <Route path = "users" element={<h2>Aqui iran los usuarios</h2>}></Route>
        <Route path = "testimonios" element={<h2>Aqui iran los testimonios</h2>}></Route>
        <Route path = "eventos/create" element={<CreateEvento />}></Route>
        <Route path = "eventos" element={<EventosList />}></Route>
        <Route path = "sedes" element={<h2>Aqui iran las sedes</h2>}></Route>        
      </Route>
      
    </Routes>
  );
};
