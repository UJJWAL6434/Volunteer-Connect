import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Truck, Plus, UserCheck, BrainCircuit, Send, Radio } from "lucide-react";
import Map from "@/components/Map";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { volunteers, disasters, addDisaster, sendAlert, verifyVolunteer } = useStore();
  const { toast } = useToast();
  
  // New Disaster Form State
  const [newDisaster, setNewDisaster] = useState({ name: '', type: 'Flood', lat: 28.6139, lng: 77.2090, radius: 5000 });
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedDisasterId, setSelectedDisasterId] = useState<string>("");
  const [alertMessage, setAlertMessage] = useState("");

  const handleCreateDisaster = () => {
    addDisaster({
      name: newDisaster.name,
      type: newDisaster.type,
      location: [newDisaster.lat, newDisaster.lng],
      radius: newDisaster.radius,
      severity: 'high'
    });
    toast({ title: "Disaster Zone Created", description: "AI is identifying nearby volunteers..." });
  };

  const handleSendAlert = () => {
    if (!selectedDisasterId) return;
    sendAlert(selectedDisasterId, alertMessage);
    setIsAlertOpen(false);
    toast({ title: "Alert Sent", description: "Notifications sent to all volunteers in the danger zone." });
  };

  const mapMarkers = [
    ...volunteers.map(v => ({ position: v.location, title: v.name, description: v.skills.join(', '), type: 'volunteer' as const })),
  ];

  const mapCircles = disasters.map(d => ({
    center: d.location,
    radius: d.radius,
    color: 'red',
    description: d.name
  }));

  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold uppercase tracking-wide">Command Center</h1>
          <p className="text-muted-foreground">Admin Control Dashboard</p>
        </div>
        <div className="flex gap-2">
           <Dialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
             <DialogTrigger asChild>
               <Button variant="destructive" className="animate-pulse">
                 <Radio className="mr-2 h-4 w-4" />
                 Broadcast Alert
               </Button>
             </DialogTrigger>
             <DialogContent>
               <DialogHeader>
                 <DialogTitle>Send Emergency Broadcast</DialogTitle>
               </DialogHeader>
               <div className="space-y-4 py-4">
                 <div className="space-y-2">
                   <Label>Select Disaster Zone</Label>
                   <Select onValueChange={setSelectedDisasterId}>
                     <SelectTrigger>
                       <SelectValue placeholder="Select zone..." />
                     </SelectTrigger>
                     <SelectContent>
                       {disasters.map(d => (
                         <SelectItem key={d.id} value={d.id}>{d.name} ({d.type})</SelectItem>
                       ))}
                     </SelectContent>
                   </Select>
                 </div>
                 <div className="space-y-2">
                   <Label>Message</Label>
                   <Input 
                     placeholder="e.g., Evacuate immediately to Shelter B" 
                     value={alertMessage}
                     onChange={(e) => setAlertMessage(e.target.value)}
                   />
                 </div>
               </div>
               <DialogFooter>
                 <Button onClick={handleSendAlert} className="w-full bg-destructive hover:bg-destructive/90">
                   <Send className="mr-2 h-4 w-4" /> Send SMS & App Alert
                 </Button>
               </DialogFooter>
             </DialogContent>
           </Dialog>

           <Dialog>
             <DialogTrigger asChild>
               <Button>
                 <Plus className="mr-2 h-4 w-4" />
                 Add Disaster Zone
               </Button>
             </DialogTrigger>
             <DialogContent>
               <DialogHeader>
                 <DialogTitle>Create New Disaster Zone</DialogTitle>
               </DialogHeader>
               <div className="space-y-4 py-4">
                 <div className="space-y-2">
                   <Label>Zone Name</Label>
                   <Input value={newDisaster.name} onChange={e => setNewDisaster({...newDisaster, name: e.target.value})} placeholder="Sector 12 Flood" />
                 </div>
                 <div className="space-y-2">
                   <Label>Type</Label>
                   <Select onValueChange={(v) => setNewDisaster({...newDisaster, type: v})} defaultValue="Flood">
                     <SelectTrigger><SelectValue /></SelectTrigger>
                     <SelectContent>
                       <SelectItem value="Flood">Flood</SelectItem>
                       <SelectItem value="Fire">Fire</SelectItem>
                       <SelectItem value="Earthquake">Earthquake</SelectItem>
                     </SelectContent>
                   </Select>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                   <div className="space-y-2">
                     <Label>Lat</Label>
                     <Input type="number" value={newDisaster.lat} onChange={e => setNewDisaster({...newDisaster, lat: parseFloat(e.target.value)})} />
                   </div>
                   <div className="space-y-2">
                     <Label>Lng</Label>
                     <Input type="number" value={newDisaster.lng} onChange={e => setNewDisaster({...newDisaster, lng: parseFloat(e.target.value)})} />
                   </div>
                 </div>
               </div>
               <DialogFooter>
                 <Button onClick={handleCreateDisaster}>Create Zone</Button>
               </DialogFooter>
             </DialogContent>
           </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-primary text-primary-foreground border-none">
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">{disasters.length}</div>
             <p className="text-sm font-medium opacity-90 uppercase tracking-wide">Active Disasters</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">{volunteers.length}</div>
             <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Registered Volunteers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
             <div className="text-4xl font-bold font-heading mb-1">{volunteers.filter(v => v.verified).length}</div>
             <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Verified Units</p>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 text-white border-none">
          <CardContent className="pt-6">
             <div className="flex items-center gap-2 mb-1 text-emerald-400">
               <BrainCircuit className="h-6 w-6" />
               <span className="font-bold">AI Online</span>
             </div>
             <p className="text-xs opacity-70">Predictive Resource Allocation: Active</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Map View */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden border-2 border-muted h-[600px] flex flex-col">
            <CardHeader className="bg-muted/30 pb-4 shrink-0">
              <CardTitle className="flex items-center gap-2">
                Live Operations Map
                <Badge variant="outline" className="ml-2 bg-background font-normal">
                  Real-time Data
                </Badge>
              </CardTitle>
            </CardHeader>
            <div className="flex-1 relative z-0">
              <Map 
                markers={mapMarkers}
                circles={mapCircles}
                center={[28.6139, 77.2090]}
                zoom={11}
              />
            </div>
          </Card>
        </div>

        {/* Sidebar Lists */}
        <div className="space-y-6">
          <Tabs defaultValue="volunteers" className="w-full">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="volunteers">Verification</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>
            
            <TabsContent value="volunteers" className="space-y-4 mt-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium uppercase text-muted-foreground">Pending Verification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {volunteers.filter(v => !v.verified).map((user) => (
                    <div key={user.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.skills.join(', ')}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                          onClick={() => {
                            verifyVolunteer(user.id);
                            toast({ title: "Volunteer Verified", description: `${user.name} is now active.` });
                          }}
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-red-50">
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {volunteers.filter(v => !v.verified).length === 0 && (
                    <div className="text-center py-4 text-muted-foreground text-sm">No pending verifications</div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium uppercase text-muted-foreground">AI Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Predicted Shortage:</span>
                      <Badge variant="destructive">Medical Kits</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Response Time:</span>
                      <span className="font-mono text-green-600">12m avg</span>
                    </div>
                    <div className="p-3 bg-muted/20 rounded text-xs text-muted-foreground italic">
                      "Recommendation: Deploy 2 more units to Sector 12 based on rising water levels."
                    </div>
                  </div>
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
