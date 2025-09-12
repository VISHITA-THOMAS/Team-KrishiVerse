'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Volume2 } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/contexts/language-context";

export default function AboutPage() {
  const { speak, isSpeaking } = useSpeech();
  const { language } = useLanguage();

  const handleSpeak = () => {
    const textToSpeak = `
      About Mannova.
      Mannova is a revolutionary platform dedicated to empowering farmers through technology, sustainable practices, and community. Our mission is to make farming more profitable, environmentally friendly, and resilient for future generations.
      Our Vision.
      We envision a world where every farmer has access to the tools and knowledge needed to thrive. By integrating advanced AI, gamification, and a supportive network, we aim to transform the agricultural landscape one farm at a time.
      What We Do.
      Provide gamified tasks to encourage sustainable farming methods.
      Use AI to verify documents and provide smart farming recommendations.
      Foster a vibrant community for farmers to share knowledge and support each other.
      Offer educational resources through our blog and integrated tips.
    `;
    speak({ text: textToSpeak, lang: language });
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>About Mannova</CardTitle>
            <Button variant="outline" size="icon" onClick={handleSpeak} disabled={isSpeaking}>
              <Volume2 className="h-5 w-5" />
              <span className="sr-only">Read page content</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            Mannova is a revolutionary platform dedicated to empowering farmers through technology, sustainable practices, and community. Our mission is to make farming more profitable, environmentally friendly, and resilient for future generations.
          </p>
          <div className="relative w-full h-64 rounded-lg overflow-hidden">
             <Image src="https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop" alt="Sustainable farming" fill style={{ objectFit: "cover" }} data-ai-hint="sustainable farming" />
          </div>
          <h3 className="text-xl font-semibold">Our Vision</h3>
          <p>
            We envision a world where every farmer has access to the tools and knowledge needed to thrive. By integrating advanced AI, gamification, and a supportive network, we aim to transform the agricultural landscape one farm at a time.
          </p>
          <h3 className="text-xl font-semibold">What We Do</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Provide gamified tasks to encourage sustainable farming methods.</li>
            <li>Use AI to verify documents and provide smart farming recommendations.</li>
            <li>Foster a vibrant community for farmers to share knowledge and support each other.</li>
            <li>Offer educational resources through our blog and integrated tips.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
