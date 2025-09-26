import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { categories } from '@/lib/data';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-6xl font-black text-gray-800 mb-4">
            Authentic Filipino Recipes
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your ultimate destination for learning how to cook traditional and modern Filipino dishes. Let's bring the taste of the Philippines to your kitchen!
          </p>
        </header>

        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link href={`/recipes/${category.name.toLowerCase()}`} key={category.name} className="group">
                <Card className="h-full overflow-hidden transform transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-2xl hover:border-primary/50">
                   <div className="relative h-48 w-full">
                      <category.icon className="absolute inset-0 w-full h-full text-gray-200 p-4" />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <h2 className="font-headline text-3xl font-bold text-white tracking-wider">
                              {category.name}
                          </h2>
                      </div>
                  </div>
                  <CardHeader className="p-6">
                    <CardDescription className="text-center text-base">{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
