import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>About AgriGain</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            AgriGain is a revolutionary platform dedicated to empowering farmers through technology, sustainable practices, and community. Our mission is to make farming more profitable, environmentally friendly, and resilient for future generations.
          </p>
          <div className="relative w-full h-64 rounded-lg overflow-hidden">
             <Image src="https://picsum.photos/seed/about/800/400" alt="Sustainable farming" layout="fill" objectFit="cover" data-ai-hint="sustainable farming" />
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
