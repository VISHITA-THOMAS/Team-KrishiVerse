import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Get in Touch</CardTitle>
          <CardDescription>We'd love to hear from you. Please fill out the form or use our contact details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name">Name</label>
            <Input id="name" placeholder="Your Name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="email">Email</label>
            <Input id="email" type="email" placeholder="your.email@example.com" />
          </div>
          <div className="space-y-2">
            <label htmlFor="message">Message</label>
            <Textarea id="message" placeholder="Your message..." />
          </div>
          <Button>Send Message</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Mail className="h-5 w-5 text-primary" />
            <span>contact@agrigain.com</span>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-5 w-5 text-primary" />
            <span>+91 123 456 7890</span>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="h-5 w-5 text-primary" />
            <span>123 AgriTech Park, Bengaluru, India</span>
          </div>
          <div className="w-full h-64 bg-muted rounded-lg mt-4">
            {/* Placeholder for a map */}
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">Map Placeholder</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
