'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Leaf, Droplets, Recycle, Bug, Sprout, Volume2 } from "lucide-react";
import { useSpeech } from "@/hooks/use-speech";
import { useLanguage } from "@/contexts/language-context";
import { Button } from "@/components/ui/button";

const sustainableMethods = [
  {
    title: "Organic Fertilizers and Composting",
    description: "Instead of chemical fertilizers, we use natural materials like cow dung, crop waste, and leaves. This enriches the soil, making it healthier and more fertile for a long time.",
    icon: Recycle,
    imageUrl: "https://images.unsplash.com/photo-1593113630424-3863ba97334b?q=80&w=2070&auto=format&fit=crop",
    imageHint: "compost pile"
  },
  {
    title: "Crop Rotation",
    description: "We avoid planting the same crop in the same place every year. Rotating different crops helps return nutrients to the soil and reduces pests and diseases naturally.",
    icon: Sprout,
    imageUrl: "https://images.unsplash.com/photo-1571164801134-555314a51145?q=80&w=1974&auto=format&fit=crop",
    imageHint: "crop rotation field"
  },
  {
    title: "Rainwater Harvesting & Drip Irrigation",
    description: "Every drop of water is precious. We save rainwater in ponds or tanks and use methods like drip irrigation to give water directly to the plant roots, avoiding wastage.",
    icon: Droplets,
    imageUrl: "https://images.unsplash.com/photo-1621258939334-31034255393d?q=80&w=2070&auto=format&fit=crop",
    imageHint: "drip irrigation"
  },
  {
    title: "Integrated Pest Management (IPM)",
    description: "Instead of spraying harmful pesticides, we use natural methods to control pests. This includes using friendly insects, traps, and natural sprays that don't harm the crop or the environment.",
    icon: Bug,
    imageUrl: "https://images.unsplash.com/photo-1588863628794-557c62391219?q=80&w=2070&auto=format&fit=crop",
    imageHint: "natural pest control"
  },
  {
    title: "Mulching and Soil Conservation",
    description: "We cover the soil with a layer of straw or dried leaves (mulch). This protects the soil from heat and wind, keeps it moist, and prevents soil erosion.",
    icon: Leaf,
    imageUrl: "https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1974&auto=format&fit=crop",
    imageHint: "mulching field"
  },
  {
    title: "Cover Cropping",
    description: "We plant specific crops like legumes or grasses during the off-season. These 'cover crops' protect the soil from erosion, suppress weeds, and add organic matter back into the soil when they are tilled in.",
    icon: Sprout,
    imageUrl: "https://images.unsplash.com/photo-1543083321-41399c647895?q=80&w=1974&auto=format&fit=crop",
    imageHint: "cover crops field"
  },
];

export default function BlogPage() {
    const { speak, isSpeaking } = useSpeech();
    const { language } = useLanguage();

    const createSpeakHandler = (text: string) => () => {
        speak({ text, lang: language });
    };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <header className="bg-green-700 text-white rounded-lg p-8 text-center shadow-lg">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">🌱 Mannova Blog</h1>
        <p className="mt-2 text-lg">Sustainable Farming for a Better Tomorrow</p>
      </header>

      {/* Introduction Section */}
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-2xl">What is Sustainable Farming?</CardTitle>
                <Button variant="outline" size="icon" onClick={createSpeakHandler("What is Sustainable Farming? In simple terms, sustainable farming is a way of growing food that is kind to our planet. It means we protect the environment, save water, keep our soil healthy, and ensure that future generations can also farm on this land. It’s about working with nature, not against it.")} disabled={isSpeaking}>
                    <Volume2 className="h-5 w-5" />
                    <span className="sr-only">Read section</span>
                </Button>
            </div>
        </CardHeader>
        <CardContent className="space-y-4 md:flex md:gap-6 md:items-center">
            <div className="md:w-2/3">
                <p className="text-muted-foreground leading-relaxed">
                    In simple terms, sustainable farming is a way of growing food that is kind to our planet. It means we protect the environment, save water, keep our soil healthy, and ensure that future generations can also farm on this land. It’s about working with nature, not against it.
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
          <CardTitle className="text-2xl">🌿 Methods of Sustainable Farming</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {sustainableMethods.map((method, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 items-start">
              <div className={`flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full`}>
                <method.icon className="h-8 w-8" />
              </div>
              <div className="flex-grow space-y-4 md:w-1/2">
                <h3 className="text-xl font-semibold">{method.title}</h3>
                <p className="text-muted-foreground">{method.description}</p>
              </div>
               <div className="flex flex-col gap-2 items-end">
                <Button variant="outline" size="icon" onClick={createSpeakHandler(`${method.title}. ${method.description}`)} disabled={isSpeaking}>
                    <Volume2 className="h-4 w-4" />
                    <span className="sr-only">Read method</span>
                </Button>
                <div className="relative w-full md:w-48 h-40 rounded-lg overflow-hidden">
                    <Image src={method.imageUrl} alt={method.title} fill style={{ objectFit: 'cover' }} data-ai-hint={method.imageHint} />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Benefits Section */}
      <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle className="text-2xl">🌎 Why Sustainable Farming Matters</CardTitle>
                 <Button variant="outline" size="icon" onClick={createSpeakHandler("Why Sustainable Farming Matters. Healthier Food: Crops grown without harmful chemicals are better for our health. Better Income for Farmers: It reduces the cost of expensive chemicals and improves soil health, leading to better long-term yields. Improves Soil Fertility: Natural methods make the soil richer and more productive for years to come. Protects Nature: It helps conserve water, reduce pollution, and supports biodiversity.")} disabled={isSpeaking}>
                    <Volume2 className="h-5 w-5" />
                    <span className="sr-only">Read section</span>
                </Button>
            </div>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><span className="font-semibold text-foreground">Healthier Food:</span> Crops grown without harmful chemicals are better for our health.</li>
            <li><span className="font-semibold text-foreground">Better Income for Farmers:</span> It reduces the cost of expensive chemicals and improves soil health, leading to better long-term yields.</li>
            <li><span className="font-semibold text-foreground">Improves Soil Fertility:</span> Natural methods make the soil richer and more productive for years to come.</li>
            <li><span className="font-semibold text-foreground">Protects Nature:</span> It helps conserve water, reduce pollution, and supports biodiversity.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Footer */}
      <footer className="text-center text-sm text-muted-foreground py-4">
        © 2025 Mannova | Empowering Farmers Sustainably
      </footer>
    </div>
  );
}
