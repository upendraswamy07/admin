import React, { useState } from "react";
import LoginPage from "@/components/admin/LoginPage";
import DashboardLayout from "@/components/admin/DashboardLayout";
import Dashboard from "@/components/admin/Dashboard";
import UserManagement from "@/components/admin/UserManagement";
import TransactionManagement from "@/components/admin/TransactionManagement";
import SupportTickets from "@/components/admin/SupportTickets";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");

  const handleLogin = (credentials: { email: string; password: string }) => {
    // In a real app, this would validate against a backend
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView("dashboard");
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "users":
        return <UserManagement />;
      case "transactions":
        return <TransactionManagement />;
      case "support":
        return <SupportTickets />;
      case "analytics":
        return <Dashboard />; // Reuse dashboard for now
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <DashboardLayout
      currentView={currentView}
      onViewChange={setCurrentView}
      onLogout={handleLogout}
    >
      {renderCurrentView()}
    </DashboardLayout>
  );
};

export default Index;
