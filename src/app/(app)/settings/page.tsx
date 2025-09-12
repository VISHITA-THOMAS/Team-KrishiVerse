'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/language-context";
import { Volume2, Bell, User, Palette } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";

export default function SettingsPage() {
    const { language, setLanguage } = useLanguage();
    const { speak, isSpeaking } = useSpeech();

    const handleSpeak = () => {
        const textToSpeak = `
            Settings.
            Manage your account and app preferences.
            Language Settings. Choose your preferred language.
            Notification Preferences. Receive task reminders. Receive community updates. Receive promotional offers.
            Account Settings. Edit Profile. Change Phone Number. Logout.
            Theme Settings. Choose app theme.
        `;
        speak({ text: textToSpeak, lang: language });
    };


  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="text-muted-foreground">Manage your account and app preferences.</p>
            </div>
            <Button variant="outline" size="icon" onClick={handleSpeak} disabled={isSpeaking}>
              <Volume2 className="h-5 w-5" />
              <span className="sr-only">Read page content</span>
            </Button>
        </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Volume2 className="h-5 w-5" /> Language Settings</CardTitle>
          <CardDescription>Choose your preferred language for the app.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex items-center space-x-2">
            <span>English</span>
            <Switch
              checked={language === 'ml'}
              onCheckedChange={(checked) => setLanguage(checked ? 'ml' : 'en')}
            />
            <span>മലയാളം</span>
        </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Notification Preferences</CardTitle>
          <CardDescription>Control what notifications you receive.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="task-reminders">Receive task reminders</Label>
                <Switch id="task-reminders" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
                <Label htmlFor="community-updates">Receive community updates</Label>
                <Switch id="community-updates" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
                <Label htmlFor="promotional-offers">Receive promotional offers</Label>
                <Switch id="promotional-offers" />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Account Settings</CardTitle>
           <CardDescription>Manage your account details.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-2">
            <Button>Edit Profile</Button>
            <Button variant="outline">Change Phone Number</Button>
            <Button variant="destructive">Logout</Button>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5" /> Theme Settings</CardTitle>
           <CardDescription>Choose your preferred app theme.</CardDescription>
        </CardHeader>
        <CardContent>
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                </SelectContent>
            </Select>
        </CardContent>
      </Card>
    </div>
  );
}
