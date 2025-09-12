'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Leaf, Droplets, Recycle, Bug, Sprout, Volume2, VolumeX } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";

const sustainableMethods = [
  {
    titleKey: "methodTitle1",
    descriptionKey: "methodDesc1",
    icon: Recycle,
    imageUrl: "https://images.unsplash.com/photo-1593113630424-3863ba97334b?q=80&w=2070&auto=format&fit=crop",
    imageHint: "compost pile"
  },
  {
    titleKey: "methodTitle2",
    descriptionKey: "methodDesc2",
    icon: Sprout,
    imageUrl: "https://images.unsplash.com/photo-1571164801134-555314a51145?q=80&w=1974&auto=format&fit=crop",
    imageHint: "crop rotation field"
  },
  {
    titleKey: "methodTitle3",
    descriptionKey: "methodDesc3",
    icon: Droplets,
    imageUrl: "https://images.unsplash.com/photo-1621258939334-31034255393d?q=80&w=2070&auto=format&fit=crop",
    imageHint: "drip irrigation"
  },
  {
    titleKey: "methodTitle4",
    descriptionKey: "methodDesc4",
    icon: Bug,
    imageUrl: "https://images.unsplash.com/photo-1588863628794-557c62391219?q=80&w=2070&auto=format&fit=crop",
    imageHint: "natural pest control"
  },
  {
    titleKey: "methodTitle5",
    descriptionKey: "methodDesc5",
    icon: Leaf,
    imageUrl: "https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1974&auto=format&fit=crop",
    imageHint: "mulching field"
  },
  {
    titleKey: "methodTitle6",
    descriptionKey: "methodDesc6",
    icon: Sprout,
    imageUrl: "https://images.unsplash.com/photo-1543083321-41399c647895?q=80&w=1974&auto=format&fit=crop",
    imageHint: "cover crops field"
  },
];

export default function BlogPage() {
    const { speak, stop, isSpeaking } = useSpeech();
    const { language, t } = useLanguage();
    const [speakingId, setSpeakingId] = useState<string | null>(null);

    const createSpeakHandler = (id: string, text: string) => () => {
        if (isSpeaking && speakingId === id) {
            stop();
            setSpeakingId(null);
        } else {
            speak({ text, lang: language });
            setSpeakingId(id);
        }
    };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <header className="bg-green-700 text-white rounded-lg p-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">{t('mainTitle', 'blog')}</h1>
        <p className="mt-2 text-lg">{t('subtitle', 'blog')}</p>
      </header>

      {/* Introduction Section */}
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-2xl">{t('whatIsTitle', 'blog')}</CardTitle>
                <Button variant="outline" size="icon" onClick={createSpeakHandler('whatIs', `${t('whatIsTitle', 'blog')}. ${t('whatIsText', 'blog')}`)}>
                    {isSpeaking && speakingId === 'whatIs' ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    <span className="sr-only">{isSpeaking && speakingId === 'whatIs' ? t('stopReading', 'common') : t('readSection', 'blog')}</span>
                </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-4 md:flex md:gap-6 md:items-center">
            <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                    {t('whatIsText', 'blog')}
                </p>
            </div>
             <div className="md:w-1/3">
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?q=80&w=1974&auto=format&fit=crop" 
                        alt="A lush green farm"
                        fill
                        style={{ objectFit: 'cover' }}
                        data-ai-hint="lush green farm"
                    />
                </div>
            </div>
        </CardContent>
      </Card>
      
      {/* Main Content Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{t('methodsTitle', 'blog')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {sustainableMethods.map((method, index) => {
            const title = t(method.titleKey, 'blog');
            const description = t(method.descriptionKey, 'blog');
            const speakId = `method-${index}`;
            return (
              <div key={index} className="flex flex-col md:flex-row gap-6 items-start">
                <div className={`flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full`}>
                  <method.icon className="h-8 w-8" />
                </div>
                <div className="flex-grow space-y-4 md:w-1/2">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-muted-foreground">{description}</p>
                </div>
                 <div className="flex flex-col gap-2 items-end">
                  <Button variant="outline" size="icon" onClick={createSpeakHandler(speakId, `${title}. ${description}`)}>
                      {isSpeaking && speakingId === speakId ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      <span className="sr-only">{isSpeaking && speakingId === speakId ? t('stopReading', 'common') : t('readMethod', 'blog')}</span>
                  </Button>
                  <div className="relative w-full md:w-48 h-40 rounded-lg overflow-hidden">
                      <Image src={method.imageUrl} alt={title} fill style={{ objectFit: 'cover' }} data-ai-hint={method.imageHint} />
                  </div>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Benefits Section */}
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-2xl">{t('whyMattersTitle', 'blog')}</CardTitle>
                 <Button variant="outline" size="icon" onClick={createSpeakHandler('benefits', `${t('whyMattersTitle', 'blog')}. ${t('benefit1', 'blog')} ${t('benefit1Text', 'blog')}. ${t('benefit2', 'blog')} ${t('benefit2Text', 'blog')}. ${t('benefit3', 'blog')} ${t('benefit3Text', 'blog')}. ${t('benefit4', 'blog')} ${t('benefit4Text', 'blog')}`)}>
                    {isSpeaking && speakingId === 'benefits' ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    <span className="sr-only">{isSpeaking && speakingId === 'benefits' ? t('stopReading', 'common') : t('readSection', 'blog')}</span>
                </Button>
            </div>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><span className="font-semibold text-foreground">{t('benefit1', 'blog')}</span> {t('benefit1Text', 'blog')}</li>
            <li><span className="font-semibold text-foreground">{t('benefit2', 'blog')}</span> {t('benefit2Text', 'blog')}</li>
            <li><span className="font-semibold text-foreground">{t('benefit3', 'blog')}</span> {t('benefit3Text', 'blog')}</li>
            <li><span className="font-semibold text-foreground">{t('benefit4', 'blog')}</span> {t('benefit4Text', 'blog')}</li>
          </ul>
        </CardContent>
      </Card>

      {/* Footer */}
      <footer className="text-center text-sm text-muted-foreground py-4">
        {t('footer', 'blog')}
      </footer>
    </div>
  );
}
