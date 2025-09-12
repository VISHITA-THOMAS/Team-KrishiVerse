'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Leaf, Phone, KeyRound, Fingerprint, Mic, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [language, setLanguage] = useState('en');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [aadhaarId, setAadhaarId] = useState('');
  const [consent, setConsent] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    // Mock check for biometric availability
    if (navigator.credentials && navigator.credentials.create) {
        setIsBiometricAvailable(true);
    }
    
    // Mock GPS capture
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(position.coords);
      },
      () => {
        console.warn("Could not get location. Mocking data for now.");
      }
    );
  }, []);

  const t = (key: string) => {
    const translations: { [key: string]: { [lang: string]: string } } = {
        title: { en: 'Mannova – Growing Together Sustainably', ml: 'മന്നോവ – ഒരുമിച്ച് സുസ്ഥിരമായി വളരാം' },
        description: { en: 'Login using your phone number and OTP.', ml: 'നിങ്ങളുടെ ഫോൺ നമ്പറും OTP-യും ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക.' },
        phoneLabel: { en: 'Phone Number', ml: 'ഫോൺ നമ്പർ' },
        phonePlaceholder: { en: 'Enter your 10-digit phone number', ml: 'നിങ്ങളുടെ 10 അക്ക ഫോൺ നമ്പർ നൽകുക' },
        sendOtp: { en: 'Send OTP', ml: 'OTP അയയ്‌ക്കുക' },
        otpLabel: { en: 'Enter OTP', ml: 'OTP നൽകുക' },
        otpPlaceholder: { en: 'Enter 4-digit OTP', ml: '4 അക്ക OTP നൽകുക' },
        aadhaarLabel: { en: 'Aadhaar / Kisan ID (Optional)', ml: 'ആധാർ / കിസാൻ ഐഡി (ഓപ്ഷണൽ)' },
        aadhaarPlaceholder: { en: 'Enter your ID number', ml: 'നിങ്ങളുടെ ഐഡി നമ്പർ നൽകുക' },
        consentLabel: { en: 'I agree that Mannova will use my data only for farming benefits and government schemes.', ml: 'കർഷകർക്കുള്ള ആനുകൂല്യങ്ങൾക്കും സർക്കാർ പദ്ധതികൾക്കും വേണ്ടി മാത്രം മന്നോവ എന്റെ ഡാറ്റ ഉപയോഗിക്കുമെന്ന് ഞാൻ സമ്മതിക്കുന്നു.' },
        login: { en: 'Login', ml: 'ലോഗിൻ ചെയ്യുക' },
        biometric: { en: 'Login with Fingerprint', ml: 'വിരലടയാളം ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക' },
        voiceInstruction: { en: 'Please enter your phone number.', ml: 'ദയവായി നിങ്ങളുടെ ഫോൺ നമ്പർ നൽകുക.' }
    };
    return translations[key][language];
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
      toast({ title: language === 'en' ? "Invalid Phone Number" : "തെറ്റായ ഫോൺ നമ്പർ", description: language === 'en' ? "Please enter a valid 10-digit number." : "ദയവായി 10 അക്ക നമ്പർ നൽകുക.", variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    // Mock OTP sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsOtpSent(true);
    toast({ title: language === 'en' ? "OTP Sent" : "OTP അയച്ചു", description: language === 'en' ? `An OTP has been sent to ${phone}.` : `${phone} എന്ന നമ്പറിലേക്ക് ഒരു OTP അയച്ചിട്ടുണ്ട്.` });
  };
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
        toast({ title: language === 'en' ? "Consent Required" : "സമ്മതം ആവശ്യമാണ്", description: language === 'en' ? "Please agree to the terms to continue." : "തുടരാൻ ദയവായി നിബന്ധനകൾ അംഗീകരിക്കുക.", variant: 'destructive' });
        return;
    }
    if (otp.length !== 4) {
        toast({ title: language === 'en' ? "Invalid OTP" : "തെറ്റായ ഒ.ടി.പി", description: language === 'en' ? "Please enter the 4-digit OTP." : "ദയവായി 4 അക്ക OTP നൽകുക.", variant: 'destructive' });
        return;
    }
    setIsLoading(true);
    // Mock login and data encryption
    console.log("Mock Encrypted Phone:", btoa(phone));
    if (aadhaarId) console.log("Mock Encrypted Aadhaar:", btoa(aadhaarId));
    console.log("Mock Location:", location);

    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    toast({ title: language === 'en' ? "Login Successful" : "ലോഗിൻ വിജയിച്ചു" });
    // Redirect to dashboard
    window.location.href = '/dashboard';
  };
  
  const handleBiometricLogin = async () => {
    if (!consent) {
        toast({ title: language === 'en' ? "Consent Required" : "സമ്മതം ആവശ്യമാണ്", description: language === 'en' ? "Please agree to the terms to use biometric login." : "ബയോമെട്രിക് ലോഗിൻ ഉപയോഗിക്കുന്നതിന് ദയവായി നിബന്ധനകൾ അംഗീകരിക്കുക.", variant: 'destructive' });
        return;
    }
    toast({ title: language === 'en' ? "Biometric Login" : "ബയോമെട്രിക് ലോഗിൻ", description: language === 'en' ? "Please use your fingerprint or face to log in." : "ലോഗിൻ ചെയ്യാൻ നിങ്ങളുടെ വിരലടയാളം അല്ലെങ്കിൽ മുഖം ഉപയോഗിക്കുക." });
    // Mock biometric logic
  };

  const handleVoiceInstruction = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(t('voiceInstruction'));
      utterance.lang = language === 'en' ? 'en-US' : 'ml-IN';
      window.speechSynthesis.speak(utterance);
    } else {
      toast({ title: "Feature not supported", description: "Your browser does not support voice instructions.", variant: 'destructive'});
    }
  };


  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center gap-4 mb-2">
            <Leaf className="h-10 w-10 text-primary" />
            <h1 className="text-2xl font-bold">{t('title')}</h1>
        </div>
        <CardDescription>{t('description')}</CardDescription>
        <div className="flex items-center justify-center space-x-2 pt-4">
            <span>English</span>
            <Switch
              checked={language === 'ml'}
              onCheckedChange={(checked) => setLanguage(checked ? 'ml' : 'en')}
            />
            <span>മലയാളം</span>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={isOtpSent ? handleLogin : handleSendOtp} className="grid gap-6">
          {!isOtpSent ? (
            <div className="grid gap-2">
              <Label htmlFor="phone" className="text-base">{t('phoneLabel')}</Label>
              <div className="flex gap-2">
                <Input
                  id="phone"
                  type="tel"
                  placeholder={t('phonePlaceholder')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="h-14 text-lg"
                  maxLength={10}
                />
                <Button variant="ghost" size="icon" type="button" onClick={handleVoiceInstruction} className="h-14 w-14">
                    <Mic className="h-6 w-6"/>
                </Button>
              </div>
            </div>
          ) : (
            <>
                <div className="grid gap-2">
                    <Label htmlFor="otp" className="text-base">{t('otpLabel')}</Label>
                    <Input
                    id="otp"
                    type="text"
                    inputMode='numeric'
                    placeholder={t('otpPlaceholder')}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    className="h-14 text-lg tracking-[1em] text-center"
                    maxLength={4}
                    />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="aadhaar" className="text-base">{t('aadhaarLabel')}</Label>
                    <Input
                    id="aadhaar"
                    type="text"
                    placeholder={t('aadhaarPlaceholder')}
                    value={aadhaarId}
                    onChange={(e) => setAadhaarId(e.target.value)}
                    className="h-14 text-lg"
                    />
                </div>
            </>
          )}

          <div className="flex items-start space-x-3">
              <Checkbox id="consent" checked={consent} onCheckedChange={(checked) => setConsent(!!checked)} className="mt-1 h-5 w-5"/>
              <Label htmlFor="consent" className="text-sm text-muted-foreground">{t('consentLabel')}</Label>
          </div>
          
          <Button type="submit" className="w-full h-14 text-lg" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : (isOtpSent ? t('login') : t('sendOtp'))}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-4">
        {isBiometricAvailable && (
             <Button variant="outline" className="w-full h-14 text-lg" onClick={handleBiometricLogin} disabled={!consent}>
                <Fingerprint className="mr-2 h-6 w-6" />
                {t('biometric')}
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
