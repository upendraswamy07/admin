import React, { useState } from "react";
import { 
  BarChart3, 
  Users, 
  Package, 
  MessageSquare, 
  LogOut, 
  Menu,
  Leaf,
  DollarSign,
  TrendingUp,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

const DashboardLayout = ({ children, currentView, onViewChange, onLogout }: DashboardLayoutProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", key: "dashboard", icon: BarChart3 },
    { name: "User Management", key: "users", icon: Users },
    { name: "Listings & Transactions", key: "transactions", icon: Package },
    { name: "Support Tickets", key: "support", icon: MessageSquare },
    { name: "Analytics", key: "analytics", icon: TrendingUp },
  ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-4 border-b">
        <div className="bg-gradient-primary p-2 rounded-lg">
          <Leaf className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="font-bold text-lg">Farm Admin</h2>
          <p className="text-xs text-muted-foreground">Contract System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <div className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.key;
            
            return (
              <Button
                key={item.key}
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  isActive ? "bg-accent text-accent-foreground" : ""
                }`}
                onClick={() => {
                  onViewChange(item.key);
                  setIsMobileOpen(false);
                }}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-3 text-destructive hover:text-destructive"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gradient-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 bg-card border-r shadow-card">
        <SidebarContent />
      </div>

      {/* Mobile Layout */}
      <div className="flex-1 flex flex-col lg:hidden">
        {/* Mobile Header */}
        <header className="flex items-center justify-between p-4 bg-card border-b shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Leaf className="h-5 w-5 text-white" />
            </div>
            <h1 className="font-semibold">Farm Admin</h1>
          </div>
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </header>

        {/* Mobile Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* Desktop Content */}
      <main className="hidden lg:block flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;