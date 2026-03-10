import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import LoginScreen from "./components/LoginScreen";
import RegisterScreen from "./components/RegisterScreen";
import Dashboard from "./components/Dashboard";
import ClubsListScreen from "./components/ClubsListScreen";
import ClubMembersScreen from "./components/ClubMembersScreen";
import ProfileScreen from "./components/ProfileScreen";
import SettingsScreen from "./components/SettingsScreen";

import { ClubsProvider } from "./context/ClubsContext";

function App() {
  const [user, setUser] = useState(null); // Logged-in user
  const [registeredUser, setRegisteredUser] = useState(null); // Store registration

  return (
    <Router>
      <ClubsProvider>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={
              <LoginScreen
                setUser={setUser}
                registeredUser={registeredUser}
              />
            }
          />
          <Route
            path="/register"
            element={<RegisterScreen setRegisteredUser={setRegisteredUser} />}
          />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
          />
          <Route
            path="/clubs"
            element={user ? <ClubsListScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/clubs/:id/members"
            element={user ? <ClubMembersScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={user ? <ProfileScreen /> : <Navigate to="/login" />}
          />
          <Route
            path="/settings"
            element={user ? <SettingsScreen /> : <Navigate to="/login" />}
          />

          {/* Default */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </ClubsProvider>
    </Router>
  );
}

export default App;
