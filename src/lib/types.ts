export type Ingredient = {
  name: string;
  quantity: string;
};

export type Recipe = {
  id: string;
  slug: string;
  name: string;
  category: 'Vegan' | 'Chicken' | 'Pork' | 'Beef';
  image: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: Ingredient[];
  instructions: string[];
};

export type Category = {
  name: 'Vegan' | 'Chicken' | 'Pork' | 'Beef';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};
