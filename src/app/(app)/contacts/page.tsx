'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Volume2, VolumeX } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/contexts/language-context";

export default function ContactsPage() {
    const { speak, stop, isSpeaking } = useSpeech();
    const { language, t } = useLanguage();

    const handleSpeak = () => {
        if (isSpeaking) {
            stop();
        } else {
            const textToSpeak = `
                ${t('title', 'contacts')}. ${t('description', 'contacts')}.
                ${t('nameLabel', 'contacts')}. ${t('emailLabel', 'contacts')}. ${t('messageLabel', 'contacts')}.
                ${t('contactInfoTitle', 'contacts')}.
                Email: ${t('email', 'contacts')}.
                Phone: ${t('phone', 'contacts')}.
                Address: ${t('address', 'contacts')}.
            `;
            speak({ text: textToSpeak, lang: language });
        }
    };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
           <div className="flex justify-between items-center">
            <div>
              <CardTitle>{t('title', 'contacts')}</CardTitle>
              <CardDescription>{t('description', 'contacts')}</CardDescription>
            </div>
             <Button variant="outline" size="icon" onClick={handleSpeak}>
              {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              <span className="sr-only">{isSpeaking ? t('stopReading', 'common') : t('readContent', 'contacts')}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name">{t('nameLabel', 'contacts')}</label>
            <Input id="name" placeholder={t('namePlaceholder', 'contacts')} />
          </div>
          <div className="space-y-2">
            <label htmlFor="email">{t('emailLabel', 'contacts')}</label>
            <Input id="email" type="email" placeholder={t('emailPlaceholder', 'contacts')} />
          </div>
          <div className="space-y-2">
            <label htmlFor="message">{t('messageLabel', 'contacts')}</label>
            <Textarea id="message" placeholder={t('messagePlaceholder', 'contacts')} />
          </div>
          <Button>{t('sendMessage', 'contacts')}</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t('contactInfoTitle', 'contacts')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Mail className="h-5 w-5 text-primary" />
            <span>{t('email', 'contacts')}</span>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-5 w-5 text-primary" />
            <span>{t('phone', 'contacts')}</span>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="h-5 w-5 text-primary" />
            <span>{t('address', 'contacts')}</span>
          </div>
          <div className="w-full h-64 bg-muted rounded-lg mt-4">
            {/* Placeholder for a map */}
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">{t('mapPlaceholder', 'contacts')}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
