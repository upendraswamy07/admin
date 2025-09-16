import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  UserCheck, 
  UserX, 
  Eye,
  Shield,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const UserManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh@farmer.com",
      role: "Farmer",
      status: "Active",
      joinDate: "2024-01-15",
      lastActive: "2024-03-15",
      transactions: 23,
      verified: true,
      phone: "+91 98765 43210",
      location: "Punjab, India",
      totalEarnings: "₹2,45,000",
      crops: ["Wheat", "Rice", "Cotton"]
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@buyer.com",
      role: "Buyer",
      status: "Active",
      joinDate: "2024-02-20",
      lastActive: "2024-03-14",
      transactions: 45,
      verified: true,
      phone: "+91 87654 32109",
      location: "Mumbai, Maharashtra",
      totalSpent: "₹5,67,800",
      preferredCrops: ["Organic Vegetables", "Fruits"]
    },
    {
      id: 3,
      name: "Suresh Patel",
      email: "suresh@farm.com",
      role: "Farmer",
      status: "Pending",
      joinDate: "2024-03-10",
      lastActive: "2024-03-13",
      transactions: 0,
      verified: false,
      phone: "+91 76543 21098",
      location: "Gujarat, India",
      totalEarnings: "₹0",
      crops: ["Cotton", "Groundnut"]
    },
    {
      id: 4,
      name: "Anita Singh",
      email: "anita@green.com",
      role: "Buyer",
      status: "Blocked",
      joinDate: "2024-01-05",
      lastActive: "2024-02-28",
      transactions: 12,
      verified: true,
      phone: "+91 65432 10987",
      location: "Delhi, India",
      totalSpent: "₹1,23,400",
      preferredCrops: ["Pulses", "Grains"]
    },
    {
      id: 5,
      name: "Vikram Reddy",
      email: "vikram@crops.com",
      role: "Farmer",
      status: "Active",
      joinDate: "2024-02-01",
      lastActive: "2024-03-15",
      transactions: 34,
      verified: true,
      phone: "+91 54321 09876",
      location: "Karnataka, India",
      totalEarnings: "₹4,12,600",
      crops: ["Rice", "Sugarcane", "Banana"]
    }
  ]);

  const handleViewDetails = (user: any) => {
    setSelectedUser(user);
    setIsDetailsOpen(true);
  };

  const handleToggleUserStatus = (userId: number) => {
    setUsers(prevUsers => 
      prevUsers.map(user => {
        if (user.id === userId) {
          const newStatus = user.status === "Active" ? "Blocked" : "Active";
          toast({
            title: "User Status Updated",
            description: `${user.name} has been ${newStatus.toLowerCase()}`,
          });
          return { ...user, status: newStatus };
        }
        return user;
      })
    );
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || user.status.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-success text-success-foreground";
      case "pending":
        return "bg-warning text-warning-foreground";
      case "blocked":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getRoleIcon = (role: string) => {
    return role === "Farmer" ? "🚜" : "🏢";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-muted-foreground">Manage farmers, buyers, and user registrations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-full">
                <UserCheck className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-xl font-bold">2,847</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-full">
                <Shield className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Approval</p>
                <p className="text-xl font-bold">23</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-full">
                <ShieldCheck className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Verified Users</p>
                <p className="text-xl font-bold">2,645</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-full">
                <UserX className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Blocked Users</p>
                <p className="text-xl font-bold">45</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>User Directory</CardTitle>
          <CardDescription>Search and filter user accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                onClick={() => setFilterStatus("all")}
                className="whitespace-nowrap"
              >
                All Users
              </Button>
              <Button
                variant={filterStatus === "active" ? "default" : "outline"}
                onClick={() => setFilterStatus("active")}
                className="whitespace-nowrap"
              >
                Active
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                onClick={() => setFilterStatus("pending")}
                className="whitespace-nowrap"
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === "blocked" ? "default" : "outline"}
                onClick={() => setFilterStatus("blocked")}
                className="whitespace-nowrap"
              >
                Blocked
              </Button>
            </div>
          </div>

          {/* Users Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead>Transactions</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium">{user.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getRoleIcon(user.role)}</span>
                        <span>{user.role}</span>
                        {user.verified && <ShieldCheck className="h-4 w-4 text-success" />}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(user.status)}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.joinDate}</TableCell>
                    <TableCell>{user.lastActive}</TableCell>
                    <TableCell>{user.transactions}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(user)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {user.status === "Active" ? (
                            <DropdownMenuItem 
                              onClick={() => handleToggleUserStatus(user.id)}
                              className="text-destructive"
                            >
                              <UserX className="mr-2 h-4 w-4" />
                              Block User
                            </DropdownMenuItem>
                          ) : user.status === "Blocked" ? (
                            <DropdownMenuItem onClick={() => handleToggleUserStatus(user.id)}>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activate User
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => handleToggleUserStatus(user.id)}>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Approve User
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* User Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-lg font-medium">
                  {selectedUser?.name.split(' ').map((n: string) => n[0]).join('')}
                </span>
              </div>
              {selectedUser?.name}
              {selectedUser?.verified && <ShieldCheck className="h-5 w-5 text-success" />}
            </DialogTitle>
            <DialogDescription>
              Detailed information about this user
            </DialogDescription>
          </DialogHeader>
          
          {selectedUser && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Contact Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Email:</strong> {selectedUser.email}</p>
                    <p><strong>Phone:</strong> {selectedUser.phone}</p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <strong>Location:</strong> {selectedUser.location}
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Account Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Role:</strong> {selectedUser.role} {getRoleIcon(selectedUser.role)}</p>
                    <p><strong>Status:</strong> 
                      <Badge className={`ml-2 ${getStatusColor(selectedUser.status)}`}>
                        {selectedUser.status}
                      </Badge>
                    </p>
                    <p><strong>Joined:</strong> {selectedUser.joinDate}</p>
                    <p><strong>Last Active:</strong> {selectedUser.lastActive}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Activity Summary
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p><strong>Total Transactions:</strong> {selectedUser.transactions}</p>
                    {selectedUser.role === "Farmer" ? (
                      <>
                        <p><strong>Total Earnings:</strong> {selectedUser.totalEarnings}</p>
                        <p><strong>Crops:</strong> {selectedUser.crops?.join(", ")}</p>
                      </>
                    ) : (
                      <>
                        <p><strong>Total Spent:</strong> {selectedUser.totalSpent}</p>
                        <p><strong>Preferred Crops:</strong> {selectedUser.preferredCrops?.join(", ")}</p>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <Button
                    variant={selectedUser.status === "Active" ? "destructive" : "default"}
                    onClick={() => {
                      handleToggleUserStatus(selectedUser.id);
                      setIsDetailsOpen(false);
                    }}
                    className="w-full"
                  >
                    {selectedUser.status === "Active" ? (
                      <>
                        <UserX className="mr-2 h-4 w-4" />
                        Block User
                      </>
                    ) : (
                      <>
                        <UserCheck className="mr-2 h-4 w-4" />
                        {selectedUser.status === "Blocked" ? "Unblock User" : "Approve User"}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserManagement;