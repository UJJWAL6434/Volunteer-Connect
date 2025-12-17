import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Activity, Users, MapPin, ShieldAlert } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/emergency_response_team_coordinating.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-zinc-900 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Emergency Response Team" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Active Emergency: Flood Response - Sector 12
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight uppercase leading-none">
            Coordinate.<br />Respond.<br /><span className="text-primary">Save Lives.</span>
          </h1>
          
          <p className="max-w-[700px] text-lg md:text-xl text-zinc-300">
            The official government platform for volunteer registration, real-time disaster coordination, and relief distribution management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider text-base h-12 px-8 w-full sm:w-auto">
                Join as Volunteer
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="lg" className="border-white/20 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-base h-12 px-8 w-full sm:w-auto backdrop-blur-sm">
                Control Center
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-t-4 border-t-primary shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Real-time Response</h3>
                <p className="text-muted-foreground">Instant alerts and live status updates from the ground zero.</p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-blue-600 shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 rounded-full bg-blue-600/10 w-12 h-12 flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Verified Volunteers</h3>
                <p className="text-muted-foreground">Skill-based vetting ensures the right people are at the right place.</p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-amber-500 shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 rounded-full bg-amber-500/10 w-12 h-12 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Geo-Tracking</h3>
                <p className="text-muted-foreground">Precise location mapping for efficient resource allocation.</p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-emerald-600 shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 rounded-full bg-emerald-600/10 w-12 h-12 flex items-center justify-center">
                  <ShieldAlert className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">Resource Mgmt</h3>
                <p className="text-muted-foreground">Track food, medicine, and rescue equipment delivery.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
