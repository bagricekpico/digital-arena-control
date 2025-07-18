import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Users, MoreVertical, Ban, CheckCircle, Server, Mail } from "lucide-react";

const UserManagement = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      email: "user1@example.com",
      name: "John Doe",
      status: "active",
      servers: 3,
      lastLogin: "2 hours ago"
    },
    {
      id: 2,
      email: "user2@example.com", 
      name: "Jane Smith",
      status: "suspended",
      servers: 0,
      lastLogin: "1 day ago"
    },
    {
      id: 3,
      email: "user3@example.com",
      name: "Bob Wilson",
      status: "active",
      servers: 1,
      lastLogin: "5 minutes ago"
    }
  ]);

  const { toast } = useToast();

  const suspendUser = (userId: number, userName: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: 'suspended', servers: 0 }
        : user
    ));
    
    toast({
      title: "User suspended",
      description: `${userName} has been suspended. All servers stopped.`,
    });
  };

  const activateUser = (userId: number, userName: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: 'active' }
        : user
    ));
    
    toast({
      title: "User activated",
      description: `${userName} has been reactivated.`,
    });
  };

  const sendNotification = (userName: string) => {
    toast({
      title: "Notification sent",
      description: `Email notification sent to ${userName}.`,
    });
  };

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? "bg-success text-success-foreground"
      : "bg-destructive text-destructive-foreground";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          User Management
        </CardTitle>
        <CardDescription>
          Manage users and their server access
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Servers</TableHead>
              <TableHead>Last Login</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(user.status)}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Server className="w-4 h-4" />
                    {user.servers}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {user.lastLogin}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {user.status === 'active' ? (
                        <DropdownMenuItem 
                          onClick={() => suspendUser(user.id, user.name)}
                          className="text-destructive"
                        >
                          <Ban className="w-4 h-4 mr-2" />
                          Suspend User
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem 
                          onClick={() => activateUser(user.id, user.name)}
                          className="text-success"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Activate User
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => sendNotification(user.name)}>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Notification
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default UserManagement;