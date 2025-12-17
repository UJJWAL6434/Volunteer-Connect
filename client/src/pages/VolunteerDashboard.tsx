import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, CheckCircle2, Navigation, AlertTriangle } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { getAllVolunteers, getVolunteerAlerts } from "@/lib/api";

export default function VolunteerDashboard() {
  const { toast } = useToast();
  
  // Mock: In production, this would come from auth context
  const { data: volunteers = [] } = useQuery({
    queryKey: ['volunteers'],
    queryFn: getAllVolunteers
  });

  const currentUser = volunteers[0]; // Mock the first volunteer as logged in
  
  const { data: alerts = [] } = useQuery({
    queryKey: ['alerts', currentUser?.id],
    queryFn: () => currentUser ? getVolunteerAlerts(currentUser.id) : Promise.resolve([]),
    enabled: !!currentUser
  });

  useEffect(() => {
    const unread = alerts.filter(a => !a.read);
    if (unread.length > 0) {
      toast({
        title: "New Emergency Alert!",
        description: unread[0].message,
        variant: "destructive",
        duration: 5000
      });
    }
  }, [alerts, toast]);

  if (!currentUser) {
    return (
      <div className="container py-8 px-4 text-center">
        <p className="text-muted-foreground">Loading volunteer data...</p>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold uppercase tracking-wide">My Missions</h1>
          <p className="text-muted-foreground">Welcome back, {currentUser.name}</p>
        </div>
        <div className="flex gap-2">
           <Badge variant={currentUser.status === 'idle' ? 'secondary' : 'default'}>
             Status: {currentUser.status.toUpperCase()}
           </Badge>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="mb-8 space-y-4">
          <h2 className="text-xl font-heading font-bold flex items-center text-destructive">
            <AlertTriangle className="mr-2 h-5 w-5" /> Emergency Alerts
          </h2>
          {alerts.map(alert => (
            <div key={alert.id} className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg flex items-start gap-4 animate-in slide-in-from-top-2" data-testid={`alert-${alert.id}`}>
               <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
               <div>
                 <h3 className="font-bold text-destructive">{alert.title}</h3>
                 <p className="text-sm text-foreground/80">{alert.message}</p>
                 <div className="text-xs text-muted-foreground mt-1">{new Date(alert.createdAt).toLocaleTimeString()}</div>
               </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-heading font-bold">Assigned Tasks</h2>
          <Card className="border-l-4 border-l-orange-500">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <Badge variant="default" className="mb-2 bg-orange-500 hover:bg-orange-600">High Priority</Badge>
                    <CardTitle className="text-xl">Deliver Food Packets</CardTitle>
                  </div>
                  <Badge variant="outline">Ongoing</Badge>
                </div>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4" /> Sector 12, Community Center
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/80 bg-muted/30 p-3 rounded-md border">
                  <strong>Instructions:</strong> Pick up 50 packets from Central Warehouse and deliver to Sector 12 Shelter.
                </p>
                <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" /> Due in 2 hours
                </div>
              </CardContent>
              <CardFooter className="flex gap-3 pt-2">
                <Button className="flex-1" variant="default" data-testid="button-mark-complete">
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Mark Complete
                </Button>
                <Button variant="outline" size="icon" data-testid="button-navigate">
                  <Navigation className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-muted/20">
             <CardHeader>
               <CardTitle>Profile Status</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="flex items-center gap-4 mb-6">
                 <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary border-2 border-primary">
                   {currentUser.name.charAt(0)}
                 </div>
                 <div>
                   <div className="font-bold text-lg" data-testid="volunteer-name">{currentUser.name}</div>
                   <div className="text-sm text-muted-foreground">{currentUser.skills.join(', ')}</div>
                   <Badge variant={currentUser.verified ? 'secondary' : 'outline'} className="mt-1">
                     {currentUser.verified ? 'Verified' : 'Pending Verification'} {currentUser.verified && <CheckCircle2 className="ml-1 h-3 w-3" />}
                   </Badge>
                 </div>
               </div>
               
               <div className="space-y-2 text-sm">
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Missions Completed</span>
                   <span className="font-bold">0</span>
                 </div>
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Hours Logged</span>
                   <span className="font-bold">0h</span>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
