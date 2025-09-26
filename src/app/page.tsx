import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { categories } from '@/lib/data';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight text-primary-foreground mb-4">
          Pinoy Kusina
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover the rich and diverse flavors of the Philippines. A culinary journey into the heart of Filipino cooking.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Browse Recipes by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link href={`/recipes/${category.name.toLowerCase()}`} key={category.name} className="group">
              <Card className="h-full transform transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-xl hover:border-primary">
                <CardHeader className="flex flex-col items-center justify-center text-center p-8">
                  <category.icon className="w-20 h-20 mb-4 text-accent transition-colors duration-300 group-hover:text-primary" />
                  <CardTitle className="text-2xl font-headline">{category.name}</CardTitle>
                  <CardDescription className="mt-2">{category.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
