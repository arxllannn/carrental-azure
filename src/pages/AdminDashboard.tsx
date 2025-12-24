import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { mockCars, mockBookings } from "@/data/mockData";
import { 
  Car, 
  Users, 
  Calendar, 
  DollarSign,
  Plus,
  Edit,
  Trash2,
  Search,
  BarChart3
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cars' | 'bookings' | 'users'>('overview');

  const stats = [
    { title: "Total Cars", value: mockCars.length, icon: Car, color: "text-blue-500" },
    { title: "Active Bookings", value: mockBookings.filter(b => b.status === 'active').length, icon: Calendar, color: "text-green-500" },
    { title: "Total Users", value: "1,234", icon: Users, color: "text-purple-500" },
    { title: "Revenue", value: "$45,678", icon: DollarSign, color: "text-orange-500" }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gradient mb-4">Admin Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage your car rental business</p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'cars', label: 'Cars', icon: Car },
              { id: 'bookings', label: 'Bookings', icon: Calendar },
              { id: 'users', label: 'Users', icon: Users }
            ].map(tab => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'primary' : 'outline'}
                onClick={() => setActiveTab(tab.id as any)}
                className="flex items-center gap-2"
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index} className="glass-card">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.title}</p>
                          <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                        <stat.icon className={`h-8 w-8 ${stat.color}`} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Cars Tab */}
          {activeTab === 'cars' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Input placeholder="Search cars..." className="w-64" />
                  <Button variant="outline">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Car
                </Button>
              </div>
              
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Car Fleet Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Full car management requires <strong>Supabase integration</strong></p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Other tabs would show similar placeholder content */}
          {(activeTab === 'bookings' || activeTab === 'users') && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="capitalize">{activeTab} Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-2">Advanced {activeTab} management requires</p>
                  <p className="font-medium">Supabase integration for backend functionality</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
