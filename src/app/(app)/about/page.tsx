'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/contexts/language-context";

export default function AboutPage() {
  const { speak, stop, isSpeaking } = useSpeech();
  const { language, t } = useLanguage();

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      const textToSpeak = `
        ${t('title', 'about')}.
        ${t('p1', 'about')}.
        ${t('visionTitle', 'about')}.
        ${t('visionText', 'about')}.
        ${t('whatWeDoTitle', 'about')}.
        ${t('li1', 'about')}.
        ${t('li2', 'about')}.
        ${t('li3', 'about')}.
        ${t('li4', 'about')}.
      `;
      speak({ text: textToSpeak, lang: language });
    }
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>{t('title', 'about')}</CardTitle>
            <Button variant="outline" size="icon" onClick={handleSpeak}>
              {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              <span className="sr-only">{isSpeaking ? t('stopReading', 'common') : t('readContent', 'about')}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            {t('p1', 'about')}
          </p>
          <div className="relative w-full h-64 rounded-lg overflow-hidden">
             <Image src="https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop" alt="Sustainable farming" fill style={{ objectFit: "cover" }} data-ai-hint="sustainable farming" />
          </div>
          <h3 className="text-xl font-semibold">{t('visionTitle', 'about')}</h3>
          <p>
            {t('visionText', 'about')}
          </p>
          <h3 className="text-xl font-semibold">{t('whatWeDoTitle', 'about')}</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>{t('li1', 'about')}</li>
            <li>{t('li2', 'about')}</li>
            <li>{t('li3', 'about')}</li>
            <li>{t('li4', 'about')}</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
