import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Map from "@/components/Map";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createVolunteer } from "@/lib/api";
import { useLocation } from "wouter";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Phone number must be at least 10 digits."),
  skills: z.array(z.string()).refine((value) => value.length > 0, {
    message: "You have to select at least one skill.",
  }),
});

export default function Register() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);
  
  const mutation = useMutation({
    mutationFn: createVolunteer,
    onSuccess: () => {
      toast({
        title: "Registration Submitted",
        description: "Your profile has been sent to the admin for verification.",
      });
      navigate("/volunteer-dashboard");
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive"
      });
    }
  });
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      skills: [],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!selectedLocation) {
      toast({ title: "Location Required", description: "Please select your location on the map.", variant: "destructive" });
      return;
    }

    mutation.mutate({
      name: values.name,
      email: values.email,
      phone: values.phone,
      skills: values.skills,
      latitude: selectedLocation[0],
      longitude: selectedLocation[1]
    });
  }

  const skillOptions = [
    { id: "Medical Aid", label: "Medical Aid / First Aid" },
    { id: "Rescue", label: "Search & Rescue" },
    { id: "Logistics", label: "Logistics & Transport" },
    { id: "Swimming", label: "Swimming / Water Rescue" },
    { id: "Cooking", label: "Food Preparation" },
    { id: "Driving", label: "Heavy Vehicle Driving" },
  ];

  return (
    <div className="container max-w-4xl py-12 px-4">
      <Card className="border-t-4 border-t-primary shadow-xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-heading font-bold uppercase tracking-wide">Volunteer Registration</CardTitle>
          <CardDescription>
            Join the official disaster response force. Your skills can save lives.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-heading font-semibold border-b pb-2">Personal Details</h3>
                  
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="skills"
                    render={() => (
                      <FormItem>
                        <div className="mb-4 mt-4">
                          <FormLabel className="text-base">Expertise</FormLabel>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {skillOptions.map((item) => (
                            <FormField
                              key={item.id}
                              control={form.control}
                              name="skills"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-2 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== item.id
                                                )
                                              )
                                        }}
                                        data-testid={`checkbox-${item.id}`}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal cursor-pointer text-sm">
                                      {item.label}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="space-y-4">
                   <h3 className="text-lg font-heading font-semibold border-b pb-2">Location</h3>
                   <p className="text-sm text-muted-foreground">
                     Click on the map to mark your exact location.
                   </p>
                   <div className="h-[400px] border rounded-md relative overflow-hidden">
                     <Map 
                       onLocationSelect={(lat, lng) => {
                         setSelectedLocation([lat, lng]);
                       }}
                       center={[28.6139, 77.2090]}
                       zoom={11}
                     />
                     {selectedLocation && (
                       <div className="absolute bottom-2 left-2 right-2 bg-background/90 p-2 rounded text-xs border shadow-sm z-[1000]">
                         Selected: {selectedLocation[0].toFixed(4)}, {selectedLocation[1].toFixed(4)}
                       </div>
                     )}
                   </div>
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full font-heading uppercase tracking-wide font-bold"
                  disabled={mutation.isPending}
                  data-testid="button-submit"
                >
                  {mutation.isPending ? "Submitting..." : "Submit for Verification"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
