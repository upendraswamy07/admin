import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Calendar,
  Send
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SupportTickets = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [replyMessage, setReplyMessage] = useState("");

  const tickets = [
    {
      id: "T001",
      title: "Payment Not Received",
      user: "John Farmer",
      userType: "Farmer",
      priority: "High",
      status: "Open",
      created: "2024-03-15",
      lastUpdate: "2024-03-15",
      category: "Payment Issue",
      description: "I completed the delivery 3 days ago but haven't received payment yet. Order #12345 for tomatoes delivery to GreenMart."
    },
    {
      id: "T002", 
      title: "Quality Dispute",
      user: "Alice Buyer",
      userType: "Buyer",
      priority: "Medium",
      status: "In Progress",
      created: "2024-03-14",
      lastUpdate: "2024-03-14",
      category: "Quality Issue",
      description: "The wheat delivered doesn't match the quality specifications agreed upon. Requesting partial refund or replacement."
    },
    {
      id: "T003",
      title: "Account Access Issue",
      user: "Bob Wilson",
      userType: "Farmer", 
      priority: "Low",
      status: "Resolved",
      created: "2024-03-13",
      lastUpdate: "2024-03-13",
      category: "Technical",
      description: "Unable to login to my account. Forgot password and reset email not working."
    },
    {
      id: "T004",
      title: "Delayed Delivery",
      user: "Mary Johnson",
      userType: "Buyer",
      priority: "High",
      status: "Open",
      created: "2024-03-12",
      lastUpdate: "2024-03-15",
      category: "Delivery Issue",
      description: "Farmer hasn't delivered the agreed quantity on time. Contract #5678 for apple harvest."
    }
  ];

  const handleTicketAction = (action: string, ticketId: string) => {
    toast({
      title: "Action Completed",
      description: `${action} performed on ticket ${ticketId}`,
    });
  };

  const handleReply = () => {
    if (!replyMessage.trim()) return;
    
    toast({
      title: "Reply Sent",
      description: "Your response has been sent to the user",
    });
    setReplyMessage("");
    setSelectedTicket(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-warning text-warning-foreground";
      case "low":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-accent text-accent-foreground";
      case "in progress":
        return "bg-warning text-warning-foreground";
      case "resolved":
        return "bg-success text-success-foreground";
      case "closed":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === "all" || ticket.priority.toLowerCase() === filterPriority.toLowerCase();
    
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Support Tickets</h1>
        <p className="text-muted-foreground">Manage user disputes and support requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-full">
                <MessageSquare className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Open Tickets</p>
                <p className="text-xl font-bold">45</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/10 rounded-full">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-xl font-bold">23</p>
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
                <p className="text-sm text-muted-foreground">Resolved Today</p>
                <p className="text-xl font-bold">12</p>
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
                <p className="text-sm text-muted-foreground">High Priority</p>
                <p className="text-xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tickets Management */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
          <CardDescription>Manage and respond to user support requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterPriority === "all" ? "default" : "outline"}
                onClick={() => setFilterPriority("all")}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={filterPriority === "high" ? "default" : "outline"}
                onClick={() => setFilterPriority("high")}
                size="sm"
              >
                High Priority
              </Button>
              <Button
                variant={filterPriority === "medium" ? "default" : "outline"}
                onClick={() => setFilterPriority("medium")}
                size="sm"
              >
                Medium
              </Button>
              <Button
                variant={filterPriority === "low" ? "default" : "outline"}
                onClick={() => setFilterPriority("low")}
                size="sm"
              >
                Low
              </Button>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{ticket.title}</p>
                        <p className="text-sm text-muted-foreground">#{ticket.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <div>
                          <p className="font-medium">{ticket.user}</p>
                          <p className="text-xs text-muted-foreground">{ticket.userType}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{ticket.category}</TableCell>
                    <TableCell>
                      <Badge className={getPriorityColor(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(ticket.status)}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {ticket.created}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedTicket(ticket)}
                            >
                              View & Reply
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Ticket #{ticket.id}: {ticket.title}</DialogTitle>
                              <DialogDescription>
                                Support ticket from {ticket.user} ({ticket.userType})
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm font-medium">Priority</p>
                                  <Badge className={getPriorityColor(ticket.priority)}>
                                    {ticket.priority}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Status</p>
                                  <Badge className={getStatusColor(ticket.status)}>
                                    {ticket.status}
                                  </Badge>
                                </div>
                              </div>
                              
                              <div>
                                <p className="text-sm font-medium mb-2">Description</p>
                                <div className="bg-muted p-3 rounded-md">
                                  <p className="text-sm">{ticket.description}</p>
                                </div>
                              </div>

                              <div>
                                <p className="text-sm font-medium mb-2">Your Response</p>
                                <Textarea
                                  placeholder="Type your response to the user..."
                                  value={replyMessage}
                                  onChange={(e) => setReplyMessage(e.target.value)}
                                  className="min-h-[100px]"
                                />
                              </div>

                              <div className="flex gap-2 justify-end">
                                <Button variant="outline" onClick={() => setSelectedTicket(null)}>
                                  Cancel
                                </Button>
                                <Button onClick={handleReply}>
                                  <Send className="mr-2 h-4 w-4" />
                                  Send Reply
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleTicketAction("Mark as Resolved", ticket.id)}>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Mark as Resolved
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTicketAction("Escalate Priority", ticket.id)}>
                              <AlertTriangle className="mr-2 h-4 w-4" />
                              Escalate Priority
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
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

export default SupportTickets;