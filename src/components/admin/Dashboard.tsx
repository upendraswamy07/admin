import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const Dashboard = () => {
  // Sample data
  const stats = [
    {
      title: "Total Users",
      value: "2,847",
      change: "+12.5%",
      icon: Users,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Active Listings",
      value: "1,245",
      change: "+8.2%",
      icon: Package,
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      title: "Total Revenue",
      value: "₹58.4L",
      change: "+23.1%",
      icon: DollarSign,
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      title: "Success Rate",
      value: "94.2%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  const salesData = [
    { month: "Jan", sales: 4500, contracts: 120 },
    { month: "Feb", sales: 5200, contracts: 145 },
    { month: "Mar", sales: 4800, contracts: 135 },
    { month: "Apr", sales: 6100, contracts: 180 },
    { month: "May", sales: 7200, contracts: 210 },
    { month: "Jun", sales: 6800, contracts: 195 }
  ];

  const pieData = [
    { name: "Vegetables", value: 35, color: "#10b981" },
    { name: "Grains", value: 28, color: "#f59e0b" },
    { name: "Fruits", value: 22, color: "#3b82f6" },
    { name: "Dairy", value: 15, color: "#8b5cf6" }
  ];

  const recentActivities = [
    { user: "Rajesh Kumar", action: "Created new listing", product: "Organic Tomatoes", time: "2 hours ago", status: "success" },
    { user: "Priya Sharma", action: "Placed order", product: "Fresh Wheat", time: "4 hours ago", status: "pending" },
    { user: "Suresh Patel", action: "Completed transaction", product: "Apple Harvest", time: "6 hours ago", status: "success" },
    { user: "Anita Singh", action: "Disputed order", product: "Corn Supply", time: "8 hours ago", status: "warning" }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">Monitor your farming contract system performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="shadow-card hover:shadow-elevated transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className={`text-sm ${stat.color}`}>{stat.change} from last month</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Sales & Contracts</CardTitle>
            <CardDescription>Monthly performance overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="hsl(var(--accent))" name="Sales (₹)" />
                <Bar dataKey="contracts" fill="hsl(var(--primary))" name="Contracts" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Product Distribution */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Product Distribution</CardTitle>
            <CardDescription>Market share by product category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
          <CardDescription>Latest user actions and transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-full ${
                    activity.status === 'success' ? 'bg-success/10' :
                    activity.status === 'pending' ? 'bg-warning/10' :
                    'bg-destructive/10'
                  }`}>
                    {activity.status === 'success' ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : activity.status === 'pending' ? (
                      <Clock className="h-4 w-4 text-warning" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">{activity.action} - {activity.product}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={
                    activity.status === 'success' ? 'default' :
                    activity.status === 'pending' ? 'secondary' :
                    'destructive'
                  }>
                    {activity.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;