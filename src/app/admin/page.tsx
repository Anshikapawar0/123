
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, LayoutDashboard, Bike, Package, CalendarCheck, ShoppingBag } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="py-12 container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage products, bookings, and customer orders.</p>
        </div>
        <Button className="rounded-full gap-2">
          <Plus className="h-4 w-4" /> Add New Product
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-card border border-white/5 p-1 rounded-xl h-auto flex flex-wrap">
          <TabsTrigger value="overview" className="rounded-lg py-2.5 px-6 gap-2">
            <LayoutDashboard className="h-4 w-4" /> Overview
          </TabsTrigger>
          <TabsTrigger value="products" className="rounded-lg py-2.5 px-6 gap-2">
            <Bike className="h-4 w-4" /> Products
          </TabsTrigger>
          <TabsTrigger value="bookings" className="rounded-lg py-2.5 px-6 gap-2">
            <CalendarCheck className="h-4 w-4" /> Test Rides
          </TabsTrigger>
          <TabsTrigger value="orders" className="rounded-lg py-2.5 px-6 gap-2">
            <ShoppingBag className="h-4 w-4" /> Orders
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Total Revenue", value: "₹4,25,000", color: "text-primary" },
              { label: "Pending Orders", value: "12", color: "text-foreground" },
              { label: "New Bookings", value: "8", color: "text-foreground" },
              { label: "Active Products", value: "24", color: "text-foreground" }
            ].map((stat, i) => (
              <Card key={i} className="glass-card">
                <CardContent className="p-8 text-center space-y-2">
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
                  <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="products">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Catalog Management</CardTitle>
              <CardDescription>Edit or remove existing scooter and accessory listings.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { name: "Sarle Model X", type: "Scooter", price: "₹85,000", status: "In Stock" },
                    { name: "Sarle City Lite", type: "Scooter", price: "₹65,000", status: "Low Stock" },
                    { name: "Smart Helmet", type: "Accessory", price: "₹4,500", status: "In Stock" },
                  ].map((p, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>{p.type}</TableCell>
                      <TableCell>{p.price}</TableCell>
                      <TableCell>
                        <Badge variant={p.status === "In Stock" ? "default" : "outline"} className={p.status === "In Stock" ? "bg-primary/20 text-primary hover:bg-primary/30" : "text-amber-500 border-amber-500/50"}>
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="hover:text-primary"><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Recent Test Ride Bookings</CardTitle>
              <CardDescription>Manage appointments from customers in Betul.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Scooter</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { customer: "Rahul Sharma", model: "Model X", date: "2023-11-20", status: "Confirmed" },
                    { customer: "Sneha Patel", model: "City Lite", date: "2023-11-21", status: "Pending" },
                  ].map((b, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{b.customer}</TableCell>
                      <TableCell>{b.model}</TableCell>
                      <TableCell>{b.date}</TableCell>
                      <TableCell>
                         <Badge variant="outline" className={b.status === "Confirmed" ? "text-primary border-primary/50" : ""}>
                           {b.status}
                         </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">Update Status</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
