import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    id: "blog-1",
    title: "The Future is Green: Embracing Sustainable Agriculture",
    description: "Discover how modern techniques and a return to nature can create a more resilient and profitable farming future.",
  },
  {
    id: "blog-2",
    title: "Healthy Soil, Healthy Planet: A Guide to Soil Conservation",
    description: "Learn the fundamentals of soil health and why it's the most critical asset for any farmer.",
  },
  {
    id: "blog-3",
    title: "A Farmer's Success: How Gamification Changed My Farm",
    description: "Read a success story from one of our community members on how AgriGain's task system boosted their yield and sustainability.",
  },
  {
    id: "blog-4",
    title: "Every Drop Counts: Mastering Water Conservation in Farming",
    description: "Explore innovative techniques like drip irrigation and rainwater harvesting to make the most of your water resources.",
  },
];


export default function BlogPage() {
  const postsWithImages = blogPosts.map(post => {
    const placeholder = PlaceHolderImages.find(p => p.id === post.id);
    return { ...post, ...placeholder };
  });

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      {postsWithImages.map((post) => (
        <Card key={post.id} className="flex flex-col">
          <CardHeader>
            {post.imageUrl && (
              <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  style={{objectFit: 'cover'}}
                  data-ai-hint={post.imageHint}
                />
              </div>
            )}
            <CardTitle>{post.title}</CardTitle>
            <CardDescription>{post.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            
          </CardContent>
          <CardFooter>
            <Button asChild variant="link" className="p-0 h-auto">
              <Link href="#" className="flex items-center gap-2">
                Read More <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
