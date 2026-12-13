import React from "react";

import {
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Career from "./pages/Career";
import Pricing from "./pages/Pricing";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import ClientLogin from "./pages/ClientLogin";
import ClientDashboard from "./pages/ClientDashboard";

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/career"
        element={<Career />}
      />

      <Route
        path="/pricing"
        element={<Pricing />}
      />

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/client/login"
        element={<ClientLogin />}
      />

      <Route
        path="/client/dashboard"
        element={<ClientDashboard />}
      />

    </Routes>

  );

}

export default App;
