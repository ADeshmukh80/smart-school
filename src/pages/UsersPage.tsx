import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { storage, exportToCSV, validateEmail, validateRequired } from "@/lib/utils";
import { Plus, Search, Edit2, Trash2, Download, X, RefreshCcw } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  class: string;
  status: "Active" | "Inactive";
  joinDate: string;
}

const UsersPage = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "Student", class: "", status: "Active" as const });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const defaultUsers: User[] = [
    { id: 1, name: "Rajesh Kumar", email: "teacher@smartedu.com", role: "Teacher", class: "10-A", status: "Active", joinDate: "2024-01-15" },
    { id: 2, name: "Priya Sharma", email: "student1@smartedu.com", role: "Student", class: "10-A", status: "Active", joinDate: "2024-02-01" },
    { id: 3, name: "Amit Singh", email: "student2@smartedu.com", role: "Student", class: "9-B", status: "Active", joinDate: "2024-02-03" },
    { id: 4, name: "Sara Khan", email: "parent@smartedu.com", role: "Parent", class: "10-A", status: "Active", joinDate: "2024-02-05" },
    { id: 5, name: "John Doe", email: "teacher2@smartedu.com", role: "Teacher", class: "9-B", status: "Inactive", joinDate: "2024-01-20" },
  ];
  
  // helper used both during init and manual cleanup
  const filterNullUsers = (list: any[]): User[] =>
    list.filter(u => Object.values(u).every(v => v !== null && v !== undefined));

  // produce a few random users for reset/initialization
  const randomNames = [
    "Alex Johnson",
    "Emma Williams",
    "Michael Brown",
    "Sophia Martinez",
    "Daniel Lee",
    "Olivia Davis",
    "Liam Garcia",
    "Ava Rodriguez",
    "Noah Wilson",
    "Isabella Anderson"
  ];
  const roles = ["Admin", "Teacher", "Student", "Parent"];
  const statuses: Array<"Active" | "Inactive"> = ["Active", "Inactive"];

  const getRandomUsers = (count: number): User[] => {
    const shuffled = [...randomNames].sort(() => 0.5 - Math.random());
    return Array.from({ length: count }, (_, i) => {
      const name = shuffled[i % shuffled.length];
      const email = name.toLowerCase().replace(/\s+/g, ".") + i + "@smartedu.com";
      return {
        id: i + 1,
        name,
        email,
        role: roles[Math.floor(Math.random() * roles.length)],
        class: `${Math.ceil(Math.random() * 12)}-${String.fromCharCode(65 + Math.floor(Math.random() * 6))}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        joinDate: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split("T")[0],
      };
    });
  };

  const [users, setUsers] = useState<User[]>(() => {
    const stored = storage.get("users", defaultUsers) || defaultUsers;
    return filterNullUsers(stored);
  });

  useEffect(() => {
    storage.set("users", users);
  }, [users]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!validateRequired(formData.name)) errors.name = "Name is required";
    if (!validateEmail(formData.email)) errors.email = "Valid email is required";
    if (!validateRequired(formData.role)) errors.role = "Role is required";
    
    // Check for duplicate email (excluding current user if editing)
    const emailExists = users.some(u => u.email === formData.email && u.id !== (editingUserId || -1));
    if (emailExists) errors.email = "Email already in use";
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenDialog = (user?: User) => {
    if (user) {
      setFormData({ name: user.name, email: user.email, role: user.role as any, class: user.class, status: user.status });
      setEditingUserId(user.id);
    } else {
      setFormData({ name: "", email: "", role: "Student", class: "", status: "Active" });
      setEditingUserId(null);
    }
    setFormErrors({});
    setIsDialogOpen(true);
  };

  const handleSaveUser = () => {
    if (!validateForm()) return;

    if (editingUserId) {
      setUsers(users.map(u => u.id === editingUserId ? { ...u, ...formData } : u));
      toast({
        title: "User Updated",
        description: `${formData.name} has been updated successfully.`,
      });
    } else {
      const newUser: User = {
        id: Math.max(...users.map(u => u.id), 0) + 1,
        ...formData,
        joinDate: new Date().toISOString().split('T')[0],
      };
      setUsers([...users, newUser]);
      toast({
        title: "User Added",
        description: `${formData.name} has been added successfully.`,
      });
    }
    setIsDialogOpen(false);
  };

  const handleDeleteUser = (userId: number) => {
    const user = users.find(u => u.id === userId);
    setUsers(users.filter(u => u.id !== userId));
    toast({
      title: "User Deleted",
      description: `${user?.name} has been removed from the system.`,
      variant: "destructive" as const,
    });
  };

  const handleToggleStatus = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
        : u
    ));
  };

  const handleExport = () => {
    const exportData = users.map(({ id, name, email, role, class: cls, status, joinDate }) => ({
      ID: id,
      Name: name,
      Email: email,
      Role: role,
      Class: cls,
      Status: status,
      "Join Date": joinDate,
    }));
    exportToCSV("users", exportData);
    toast({
      title: "Export Complete",
      description: "User data exported to CSV successfully.",
    });
  };

  // remove any records that have null/undefined fields
  const handleCleanNull = () => {
    const cleaned = filterNullUsers(users as any);
    if (cleaned.length === users.length) {
      toast({ title: "No Null Records", description: "No invalid users found." });
      return;
    }
    setUsers(cleaned);
    toast({ title: "Cleanup Complete", description: "Removed null or incomplete user records." });
  };

  // wipes and replaces with six fresh random users
  const handleResetUsers = () => {
    const fresh = getRandomUsers(6);
    setUsers(fresh);
    toast({
      title: "Users Reset",
      description: "Replaced all records with 6 new random users.",
    });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Users Management</h1>
            <p className="text-sm text-muted-foreground">Manage all system users and permissions</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="h-4 w-4" /> Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>{editingUserId ? "Edit User" : "Add New User"}</DialogTitle>
                <DialogDescription>
                  {editingUserId ? "Update user information" : "Enter details for the new user"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({...formData, name: e.target.value});
                      if (formErrors.name) setFormErrors({...formErrors, name: ""});
                    }}
                    className={formErrors.name ? "border-destructive" : ""}
                  />
                  {formErrors.name && <p className="text-xs text-destructive">{formErrors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({...formData, email: e.target.value});
                      if (formErrors.email) setFormErrors({...formErrors, email: ""});
                    }}
                    className={formErrors.email ? "border-destructive" : ""}
                  />
                  {formErrors.email && <p className="text-xs text-destructive">{formErrors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Teacher">Teacher</SelectItem>
                      <SelectItem value="Student">Student</SelectItem>
                      <SelectItem value="Parent">Parent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="class">Class / Section</Label>
                  <Input
                    id="class"
                    placeholder="e.g., 10-A"
                    value={formData.class}
                    onChange={(e) => setFormData({...formData, class: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value as any})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSaveUser}>{editingUserId ? "Update" : "Add"} User</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>All Users</CardTitle>
              <CardDescription>Total Users: {users.length}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handleExport} className="gap-2">
                <Download className="h-4 w-4" /> Export CSV
              </Button>
              <Button size="sm" variant="outline" onClick={handleCleanNull} className="gap-2">
                <X className="h-4 w-4" /> Clean Nulls
              </Button>
              <Button size="sm" variant="outline" onClick={handleResetUsers} className="gap-2">
                <RefreshCcw className="h-4 w-4" /> Reset Users
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, or role..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="hidden sm:table-cell">Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="hidden md:table-cell">Class</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No users found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow key={user.id} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell className="hidden sm:table-cell text-muted-foreground">{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">{user.role}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{user.class || "—"}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={user.status === "Active" ? "default" : "secondary"} 
                            className="text-xs cursor-pointer"
                            onClick={() => handleToggleStatus(user.id)}
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOpenDialog(user)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete User</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to delete {user.name}? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <div className="flex gap-2 justify-end">
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction 
                                    className="bg-destructive hover:bg-destructive/90"
                                    onClick={() => handleDeleteUser(user.id)}
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </div>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UsersPage;
