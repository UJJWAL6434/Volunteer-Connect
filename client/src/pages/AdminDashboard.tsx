import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Truck, Users, Map as MapIcon, Plus, UserCheck } from "lucide-react";
import mapImage from "@assets/generated_images/stylized_digital_map_interface.png";

export default function AdminDashboard() {
  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold uppercase tracking-wide">Command Center</h1>
          <p className="text-muted-foreground">Admin Control Dashboard</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
             <AlertCircle className="mr-2 h-4 w-4" />
             Create New Alert
           </Button>
           <Button>
             <Plus className="mr-2 h-4 w-4" />
             Assign Task
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">3</div>
             <p className="text-sm font-medium opacity-90 uppercase tracking-wide">Active Disasters</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">142</div>
             <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Active Volunteers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">28</div>
             <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Pending Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">12</div>
             <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Resource Deliveries</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Map View */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden border-2 border-muted">
            <CardHeader className="bg-muted/30 pb-4">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <MapIcon className="h-5 w-5" />
                  Live Operations Map
                </CardTitle>
                <div className="flex gap-2 text-xs font-mono">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Critical</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Warning</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Safe</span>
                </div>
              </div>
            </CardHeader>
            <div className="relative h-[400px] bg-zinc-950 w-full group">
              <img 
                src={mapImage} 
                alt="Operations Map" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
              />
              
              {/* Fake Map Markers */}
              <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative group/marker">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute inset-0"></div>
                  <div className="w-4 h-4 bg-red-600 border-2 border-white rounded-full relative z-10 cursor-pointer shadow-lg"></div>
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 whitespace-nowrap z-20 pointer-events-none">
                    Sector 12 Flood
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative group/marker">
                   <div className="w-3 h-3 bg-blue-500 border-2 border-white rounded-full relative z-10 cursor-pointer shadow-lg"></div>
                   <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 whitespace-nowrap z-20 pointer-events-none">
                    Unit Alpha (Moving)
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { id: 1, title: "Flash Flood Warning - Sector 12", time: "10 mins ago", severity: "Critical" },
                  { id: 2, title: "Medical Supplies Request - Shelter B", time: "25 mins ago", severity: "High" },
                  { id: 3, title: "Route 4 Blocked - Debris", time: "1 hour ago", severity: "Medium" },
                ].map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg bg-muted/10">
                    <div className="flex items-center gap-3">
                      <AlertCircle className={`h-5 w-5 ${alert.severity === 'Critical' ? 'text-destructive' : alert.severity === 'High' ? 'text-orange-500' : 'text-yellow-500'}`} />
                      <div>
                        <div className="font-semibold">{alert.title}</div>
                        <div className="text-xs text-muted-foreground">{alert.time}</div>
                      </div>
                    </div>
                    <Badge variant={alert.severity === 'Critical' ? 'destructive' : 'secondary'}>{alert.severity}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Lists */}
        <div className="space-y-6">
          <Tabs defaultValue="volunteers" className="w-full">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="volunteers">Verify Users</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>
            
            <TabsContent value="volunteers" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium uppercase text-muted-foreground">Pending Verification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Sarah Connor", skill: "Medical Aid", id: 1 },
                    { name: "Mike Ross", skill: "Logistics", id: 2 },
                    { name: "Elena Fisher", skill: "Rescue", id: 3 },
                  ].map((user) => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.skill}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-red-50">
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="resources" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-3">
                   <CardTitle className="text-sm font-medium uppercase text-muted-foreground">Shipment Tracking</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   {[
                    { id: "S-102", item: "Medical Kits (50)", status: "In Transit", dest: "Shelter A" },
                    { id: "S-103", item: "Food Packets (200)", status: "Delivered", dest: "Sector 12" },
                    { id: "S-104", item: "Water Bottles (500)", status: "Pending", dest: "Shelter B" },
                   ].map((item) => (
                     <div key={item.id} className="border-l-2 border-muted pl-3 py-1">
                       <div className="flex justify-between items-start">
                         <span className="text-xs font-mono text-muted-foreground">{item.id}</span>
                         <Badge variant="outline" className="text-[10px] h-5">{item.status}</Badge>
                       </div>
                       <div className="font-medium text-sm">{item.item}</div>
                       <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                         <Truck className="h-3 w-3" /> {item.dest}
                       </div>
                     </div>
                   ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
