import { Link, useLocation } from "wouter";
import { AlertCircle, Shield, Map, Package, Menu, X, LayoutDashboard, UserPlus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: Shield },
    { href: "/register", label: "Volunteer", icon: UserPlus },
    { href: "/volunteer-dashboard", label: "My Tasks", icon: Map },
    { href: "/admin", label: "Command Center", icon: LayoutDashboard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl uppercase tracking-wider text-primary cursor-pointer hover:opacity-80 transition-opacity">
              <AlertCircle className="h-6 w-6" />
              <span>ResQConnect</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2 cursor-pointer",
                  location === item.href
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground"
                )}
              >
                  <item.icon className="h-4 w-4" />
                  {item.label}
              </Link>
            ))}
            <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wide">
              Emergency Alert
            </Button>
          </nav>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-6">
                {navItems.map((item) => (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={cn(
                      "text-lg font-medium transition-colors hover:text-primary flex items-center gap-3 cursor-pointer",
                      location === item.href ? "text-primary" : "text-foreground"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-muted/30 py-6 md:py-8">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © 2024 ResQConnect. Official Disaster Response Coordination Platform.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:underline cursor-pointer">Privacy</Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:underline cursor-pointer">Terms</Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:underline cursor-pointer">Contact Control</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
