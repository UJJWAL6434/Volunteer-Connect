import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, CheckCircle2, Navigation, MessageSquare } from "lucide-react";

export default function VolunteerDashboard() {
  const tasks = [
    {
      id: 1,
      title: "Deliver Food Packets",
      location: "Community Center, Sector 12",
      priority: "High",
      status: "Ongoing",
      time: "Due in 2 hours",
      instructions: "Pick up 50 packets from Central Warehouse and deliver to Sector 12 Shelter. Contact person: Mr. Singh."
    },
    {
      id: 2,
      title: "First Aid Support",
      location: "Riverside Embankment",
      priority: "Critical",
      status: "Pending",
      time: "Immediate",
      instructions: "Report to Dr. Sharma at the mobile clinic unit."
    }
  ];

  return (
    <div className="container py-8 px-4 md:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold uppercase tracking-wide">My Missions</h1>
        <p className="text-muted-foreground">Active Tasks & Status Updates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {tasks.map((task) => (
            <Card key={task.id} className={`border-l-4 ${task.priority === 'Critical' ? 'border-l-destructive' : 'border-l-orange-500'}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <Badge variant={task.priority === 'Critical' ? 'destructive' : 'default'} className="mb-2">
                      {task.priority} Priority
                    </Badge>
                    <CardTitle className="text-xl">{task.title}</CardTitle>
                  </div>
                  <Badge variant="outline" className={task.status === 'Ongoing' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}>
                    {task.status}
                  </Badge>
                </div>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4" /> {task.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/80 bg-muted/30 p-3 rounded-md border">
                  <strong>Instructions:</strong> {task.instructions}
                </p>
                <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" /> {task.time}
                </div>
              </CardContent>
              <CardFooter className="flex gap-3 pt-2">
                <Button className="flex-1" variant="default">
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Update Status
                </Button>
                <Button variant="outline" size="icon">
                  <Navigation className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-muted/20">
             <CardHeader>
               <CardTitle>Profile Status</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="flex items-center gap-4 mb-6">
                 <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary border-2 border-primary">
                   JD
                 </div>
                 <div>
                   <div className="font-bold text-lg">John Doe</div>
                   <div className="text-sm text-muted-foreground">Certified First Responder</div>
                   <Badge variant="secondary" className="mt-1 bg-green-100 text-green-800 hover:bg-green-100">
                     Verified <CheckCircle2 className="ml-1 h-3 w-3" />
                   </Badge>
                 </div>
               </div>
               
               <div className="space-y-2 text-sm">
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Missions Completed</span>
                   <span className="font-bold">12</span>
                 </div>
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Hours Logged</span>
                   <span className="font-bold">48h</span>
                 </div>
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Current Zone</span>
                   <span className="font-bold">Sector 12</span>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
