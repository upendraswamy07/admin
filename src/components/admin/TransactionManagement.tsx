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
  Search, 
  MoreVertical, 
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Package,
  DollarSign,
  Calendar,
  TrendingUp
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const TransactionManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const listings = [
    {
      id: "L001",
      title: "Organic Tomatoes - Premium Quality",
      farmer: "John Farmer",
      quantity: "500 kg",
      price: "$2.50/kg",
      status: "Active",
      bids: 12,
      created: "2024-03-10"
    },
    {
      id: "L002", 
      title: "Fresh Wheat Harvest",
      farmer: "Mary Johnson",
      quantity: "2000 kg",
      price: "$1.80/kg",
      status: "Sold",
      bids: 8,
      created: "2024-03-08"
    },
    {
      id: "L003",
      title: "Apple Harvest - Red Delicious",
      farmer: "Bob Wilson",
      quantity: "800 kg",
      price: "$3.20/kg",
      status: "Pending",
      bids: 15,
      created: "2024-03-12"
    }
  ];

  const transactions = [
    {
      id: "T001",
      listing: "Organic Tomatoes",
      buyer: "Alice Buyer Co.",
      farmer: "John Farmer",
      amount: "$1,250",
      quantity: "500 kg",
      status: "Completed",
      date: "2024-03-15",
      paymentStatus: "Paid"
    },
    {
      id: "T002",
      listing: "Fresh Wheat Harvest",
      buyer: "GreenMart Ltd.",
      farmer: "Mary Johnson", 
      amount: "$3,600",
      quantity: "2000 kg",
      status: "In Progress",
      date: "2024-03-14",
      paymentStatus: "Pending"
    },
    {
      id: "T003",
      listing: "Corn Supply",
      buyer: "FoodCorp Inc.",
      farmer: "Bob Wilson",
      amount: "$2,100",
      quantity: "1200 kg",
      status: "Disputed",
      date: "2024-03-13",
      paymentStatus: "On Hold"
    }
  ];

  const handleAction = (action: string, id: string, type: "listing" | "transaction") => {
    toast({
      title: "Action Completed",
      description: `${action} performed on ${type} ${id}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
      case "completed":
      case "paid":
        return "bg-success text-success-foreground";
      case "pending":
      case "in progress":
        return "bg-warning text-warning-foreground";
      case "disputed":
      case "on hold":
        return "bg-destructive text-destructive-foreground";
      case "sold":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Listings & Transactions</h1>
        <p className="text-muted-foreground">Monitor produce listings and track transactions</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-full">
                <Package className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Listings</p>
                <p className="text-xl font-bold">1,245</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-xl font-bold">8,432</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-full">
                <Calendar className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-xl font-bold">156</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive/10 rounded-full">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Disputed</p>
                <p className="text-xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Listings */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Active Listings</CardTitle>
          <CardDescription>Current produce listings awaiting buyers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search listings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Filter by Category</Button>
              <Button variant="outline" size="sm">Sort by Price</Button>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Listing</TableHead>
                  <TableHead>Farmer</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Bids</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {listings.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{listing.title}</p>
                        <p className="text-sm text-muted-foreground">ID: {listing.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>{listing.farmer}</TableCell>
                    <TableCell>{listing.quantity}</TableCell>
                    <TableCell className="font-medium">{listing.price}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{listing.bids} bids</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(listing.status)}>
                        {listing.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction("View Details", listing.id, "listing")}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Flag Suspicious", listing.id, "listing")}>
                            <AlertTriangle className="mr-2 h-4 w-4" />
                            Flag Suspicious
                          </DropdownMenuItem>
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

      {/* Recent Transactions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest completed and ongoing transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction</TableHead>
                  <TableHead>Parties</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{transaction.listing}</p>
                        <p className="text-sm text-muted-foreground">#{transaction.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm"><span className="font-medium">Buyer:</span> {transaction.buyer}</p>
                        <p className="text-sm"><span className="font-medium">Farmer:</span> {transaction.farmer}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{transaction.amount}</TableCell>
                    <TableCell>{transaction.quantity}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(transaction.paymentStatus)}>
                        {transaction.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAction("View Details", transaction.id, "transaction")}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Verify Transaction", transaction.id, "transaction")}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Verify Transaction
                          </DropdownMenuItem>
                          {transaction.status === "Disputed" && (
                            <DropdownMenuItem onClick={() => handleAction("Resolve Dispute", transaction.id, "transaction")}>
                              <AlertTriangle className="mr-2 h-4 w-4" />
                              Resolve Dispute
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
    </div>
  );
};

export default TransactionManagement;