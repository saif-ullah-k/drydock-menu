export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  chef?: boolean;
  new?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const restaurant = {
  name: "Dry Dock",
  fullName: "Dry Dock Waterfront Grill",
  tagline: "Dine on the Gulf's Finest Waterfront",
  address: "412 Gulf of Mexico Drive, Longboat Key, FL 34228",
  phone: "941.383.0102",
  hours: "Sun–Thu 11am–9pm · Fri–Sat 11am–9:30pm",
  coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80",
  logo: "⚓",
};

export const menu: MenuCategory[] = [
  {
    id: "signature",
    name: "Signature",
    icon: "✦",
    items: [
      {
        id: "1",
        name: "Chilean Sea Bass",
        description: "Miso-glazed, charred bok choy, coconut jasmine rice, yuzu beurre blanc",
        price: 54,
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=80",
        popular: true,
        chef: true,
      },
      {
        id: "2",
        name: "Maine Lobster Tails",
        description: "Twin 6oz tails, drawn butter, lemon, seasonal vegetables",
        price: 53,
        image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&q=80",
        popular: true,
      },
      {
        id: "3",
        name: "Filet Mignon",
        description: "8oz prime cut, truffle mashed potatoes, bordelaise reduction, asparagus",
        price: 52,
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=900&q=80",
        chef: true,
      },
      {
        id: "4",
        name: "Bourbon Glazed Salmon",
        description: "Atlantic salmon, wild rice pilaf, maple-bourbon glaze, grilled citrus",
        price: 37,
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80",
      },
    ],
  },
  {
    id: "starters",
    name: "Starters",
    icon: "❁",
    items: [
      {
        id: "5",
        name: "Gulf Oysters",
        description: "Half dozen, mignonette, cocktail sauce, fresh lemon",
        price: 18,
        image: "https://images.unsplash.com/photo-1564844536311-de546a28c87d?w=900&q=80",
      },
      {
        id: "6",
        name: "Jumbo Shrimp Cocktail",
        description: "Five pieces, house cocktail sauce, horseradish cream",
        price: 22,
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=900&q=80",
      },
      {
        id: "7",
        name: "Crab Cakes",
        description: "Lump blue crab, remoulade, frisée, blood orange",
        price: 24,
        image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=900&q=80",
        new: true,
      },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    icon: "✿",
    items: [
      {
        id: "8",
        name: "Waterfront Cobb",
        description: "Grilled chicken, bacon, blue cheese, avocado, egg, tomato, buttermilk ranch",
        price: 19,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80",
      },
      {
        id: "9",
        name: "Ahi Tuna Poke Bowl",
        description: "Seared ahi, edamame, cucumber, pickled ginger, sesame, soy-yuzu",
        price: 24,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=80",
        popular: true,
      },
    ],
  },
  {
    id: "mains",
    name: "From the Grill",
    icon: "✦",
    items: [
      {
        id: "10",
        name: "Blackened Grouper",
        description: "Gulf-caught, cajun spice, dirty rice, charred corn, creole butter",
        price: 39,
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=80",
      },
      {
        id: "11",
        name: "Surf & Turf",
        description: "6oz filet, 4oz lobster tail, truffle fries, béarnaise",
        price: 68,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80",
        chef: true,
      },
      {
        id: "12",
        name: "Seafood Pasta",
        description: "Linguine, shrimp, scallops, clams, tomato saffron broth, grilled bread",
        price: 34,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&q=80",
      },
    ],
  },
  {
    id: "drinks",
    name: "Cocktails",
    icon: "◈",
    items: [
      {
        id: "13",
        name: "Sunset Margarita",
        description: "Blanco tequila, passionfruit, lime, tajin rim — our signature",
        price: 14,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&q=80",
        popular: true,
      },
      {
        id: "14",
        name: "Old Fashioned",
        description: "Woodford Reserve, demerara, Angostura, orange peel",
        price: 16,
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=900&q=80",
      },
      {
        id: "15",
        name: "Gulf Breeze",
        description: "Hendrick's gin, elderflower, cucumber, lime, prosecco float",
        price: 15,
        image: "https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=900&q=80",
        new: true,
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: "✧",
    items: [
      {
        id: "16",
        name: "Key Lime Pie",
        description: "Graham crust, fresh key lime curd, toasted meringue, candied zest",
        price: 12,
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=900&q=80",
        popular: true,
      },
      {
        id: "17",
        name: "Chocolate Fondant",
        description: "Warm molten chocolate, vanilla bean ice cream, raspberry coulis",
        price: 13,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=80",
      },
    ],
  },
];
