// Naye client ke liye sirf yeh file badlein.
export const site = {
  name: "Spice Villa",
  tagline: "Swad jo yaad reh jaye",
  headline: "Har bite me swad, har visit me yaad",
  subheadline: "Rajkot ka favourite multi-cuisine restaurant: dine-in, delivery aur table booking",
  description: "Spice Villa, Rajkot: North Indian, Chinese aur Fast Food. Table book karein ya WhatsApp par order karein.",
  cuisines: ["North Indian", "Chinese", "Fast Food"],
  city: "Rajkot, Gujarat",
  phone: "[PHONE]",
  whatsapp: "[WHATSAPP]",           // 91 ke saath, e.g. 919800000000
  email: "[EMAIL]",
  address: "[ADDRESS]",
  hours: "11:00 AM to 11:30 PM",
  fssai: "[FSSAI]",
  isDemo: true,
  agencyWhatsapp: "[YOUR_WHATSAPP]", // freelancer ka number (demo badge)
  social: [{ label: "Instagram", url: "" }, { label: "Facebook", url: "" }],
};

export const theme = {
  "--bg": "#FFF8F0", "--bg-alt": "#FFF1E0", "--border": "#F3E4D4",
  "--primary": "#FF7A00", "--primary-dark": "#E56A00",
  "--secondary": "#E23744", "--accent": "#2E9E5B", "--gold": "#C99A3E",
};

export type ModelKey = "pizza" | "burger" | "biryani" | "momos" | "drink" | "dessert";
export type Dish = { name: string; price: number; description: string; veg: boolean; spice: 0 | 1 | 2 | 3; model: ModelKey; glb?: string };
const d = (name: string, price: number, description: string, veg: boolean, spice: Dish["spice"], model: ModelKey): Dish =>
  ({ name, price, description, veg, spice, model });

export const menu: Record<string, Dish[]> = {
  Starters: [d("Paneer Tikka", 220, "Tandoor mein sika masaledar paneer", true, 2, "momos"), d("Chicken Tikka", 260, "Dahi aur masale mein marinated", false, 2, "momos")],
  "Main Course": [d("Veg Biryani", 210, "Sabziyon wali dum biryani", true, 2, "biryani"), d("Chicken Biryani", 280, "Dum par pakki, raita ke saath", false, 2, "biryani")],
  Chinese: [d("Veg Momos", 120, "Steamed momos, teekhi chutney", true, 1, "momos"), d("Veg Manchurian", 180, "Crispy balls, garlic sauce", true, 2, "momos")],
  "Fast Food": [d("Margherita Pizza", 199, "Cheese aur basil", true, 0, "pizza"), d("Veg Burger", 110, "Crispy patty, fresh salad", true, 1, "burger")],
  Desserts: [d("Gulab Jamun", 80, "Garam, do piece", true, 0, "dessert")],
  Beverages: [d("Masala Chaas", 50, "Thandi aur chatpati", true, 0, "drink")],
};

// Sample: asli reviews milne par replace karein
export const testimonials = [{ name: "Sample review", text: "Biryani ka swad zabardast tha." }, { name: "Sample review", text: "Family ke saath dinner bahut accha raha." }];
export const gallery = [{ emoji: "🍛", alt: "Biryani" }, { emoji: "🍕", alt: "Pizza" }, { emoji: "🪔", alt: "Ambiance" }, { emoji: "🍨", alt: "Dessert" }];

// Home page par dikhne wali dishes (menu ke naam se match karein)
export const featured = ["Paneer Tikka", "Chicken Biryani", "Veg Momos", "Margherita Pizza", "Veg Burger", "Gulab Jamun"];
export const emoji: Record<ModelKey, string> = { pizza: "🍕", burger: "🍔", biryani: "🍛", momos: "🥟", drink: "🥤", dessert: "🍨" };

export const about = {
  since: "[YEAR]",
  story: "Ghar jaisa swad aur taaza masale: isi soch se hamari rasoi shuru hui.",
  chef: "[CHEF NAME]",
  awards: ["[AWARD 1]", "[AWARD 2]"],
};
export const whyUs = [
  { emoji: "🥬", title: "Fresh ingredients", text: "Roz ka taaza saaman." },
  { emoji: "🧼", title: "Hygienic kitchen", text: "Saaf-suthri rasoi." },
  { emoji: "🛵", title: "Fast delivery", text: "Garam khana, jaldi." },
  { emoji: "👨‍👩‍👧", title: "Family dining", text: "Family room aur outdoor seating." },
];
// Google Maps > Share > Embed a map > src URL
export const mapEmbedUrl = "";
