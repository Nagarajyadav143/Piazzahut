import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Classic Pizzas
  {
    id: 'p1',
    name: 'Classic Margherita',
    description: 'Traditional Italian pizza with fresh mozzarella, tomatoes, and basil',
    price: 12.99,
    image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'classic',
    popular: true,
    customizable: true,
    options: [
      { id: 'p1o1', name: 'Extra Cheese', price: 1.5 },
      { id: 'p1o2', name: 'Gluten-Free Crust', price: 2.5 },
    ],
  },
  {
    id: 'p2',
    name: 'Pepperoni Supreme',
    description: 'Loaded with pepperoni, mozzarella, and our signature tomato sauce',
    price: 14.99,
    image: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'classic',
    popular: true,
    customizable: true,
    options: [
      { id: 'p2o1', name: 'Extra Pepperoni', price: 1.5 },
      { id: 'p2o2', name: 'Stuffed Crust', price: 2.5 },
    ],
  },

  // Gourmet Pizzas
  {
    id: 'p5',
    name: 'Truffle Mushroom',
    description: 'Wild mushrooms, truffle oil, fresh mozzarella, and arugula',
    price: 18.99,
    image: 'https://images.pexels.com/photos/1552635/pexels-photo-1552635.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'gourmet',
    popular: true,
    customizable: true,
    options: [
      { id: 'p5o1', name: 'Extra Truffle Oil', price: 2.5 },
      { id: 'p5o2', name: 'Add Prosciutto', price: 3.0 },
    ],
  },
  {
    id: 'p6',
    name: 'Mediterranean Delight',
    description: 'Feta cheese, olives, sun-dried tomatoes, and fresh herbs',
    price: 17.99,
    image: 'https://images.pexels.com/photos/845798/pexels-photo-845798.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'gourmet',
    customizable: true,
    options: [
      { id: 'p6o1', name: 'Add Artichokes', price: 2.0 },
      { id: 'p6o2', name: 'Extra Feta', price: 1.5 },
    ],
  },

  // Specialty Pizzas
  {
    id: 'p7',
    name: 'BBQ Chicken Ranch',
    description: 'Grilled chicken, BBQ sauce, ranch drizzle, red onions, and cilantro',
    price: 16.99,
    image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'specialty',
    popular: true,
    customizable: true,
    options: [
      { id: 'p7o1', name: 'Extra BBQ Sauce', price: 0.75 },
      { id: 'p7o2', name: 'Add Bacon', price: 2.0 },
    ],
  },
  {
    id: 'p8',
    name: 'Seafood Supreme',
    description: 'Shrimp, calamari, mussels, and garlic butter sauce',
    price: 19.99,
    image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'pizza',
    subcategory: 'specialty',
    customizable: true,
    options: [
      { id: 'p8o1', name: 'Extra Seafood', price: 4.0 },
      { id: 'p8o2', name: 'Spicy Garlic Sauce', price: 1.0 },
    ],
  },

  // Burgers
  {
    id: 'b1',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with cheddar cheese, lettuce, tomato, and our special sauce',
    price: 9.99,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'burger',
    popular: true,
    customizable: true,
    options: [
      { id: 'b1o1', name: 'Double Patty', price: 3.5 },
      { id: 'b1o2', name: 'Add Bacon', price: 1.5 },
    ],
  },
  {
    id: 'b2',
    name: 'Spicy Chicken Burger',
    description: 'Crispy spicy chicken fillet with lettuce, pickles, and spicy mayo',
    price: 8.99,
    image: 'https://images.pexels.com/photos/2657960/pexels-photo-2657960.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'burger',
    customizable: true,
    options: [
      { id: 'b2o1', name: 'Extra Spicy', price: 0.5 },
      { id: 'b2o2', name: 'Add Cheese', price: 1.0 },
    ],
  },
  
  // Drinks
  {
    id: 'd1',
    name: 'Classic Cola',
    description: 'Ice-cold cola served in a chilled glass',
    price: 2.49,
    image: 'https://images.pexels.com/photos/2983100/pexels-photo-2983100.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'drink',
    popular: true,
  },
  {
    id: 'd2',
    name: 'Sparkling Lemonade',
    description: 'Refreshing homemade lemonade with a sparkling twist',
    price: 3.49,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'drink',
  },
  
  // Sides
  {
    id: 's1',
    name: 'Garlic Bread',
    description: 'Freshly baked bread with garlic butter and herbs',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1070053/pexels-photo-1070053.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'side',
    popular: true,
  },
  {
    id: 's2',
    name: 'Cheesy Fries',
    description: 'Crispy french fries topped with melted cheese and bacon bits',
    price: 5.99,
    image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'side',
  },
];

export const getMenuItemsByCategory = (category: MenuItem['category'], subcategory?: string) => {
  return menuItems.filter(item => {
    if (subcategory) {
      return item.category === category && item.subcategory === subcategory;
    }
    return item.category === category;
  });
};

export const getPopularItems = () => {
  return menuItems.filter(item => item.popular);
};

export const getMenuItemById = (id: string) => {
  return menuItems.find(item => item.id === id);
};