import dog1 from "@/assets/pet-dog-1.jpg";
import dog2 from "@/assets/pet-dog-2.jpg";
import cat1 from "@/assets/pet-cat-1.jpg";
import cat2 from "@/assets/pet-cat-2.jpg";
import bird1 from "@/assets/pet-bird-1.jpg";
import rabbit1 from "@/assets/pet-rabbit-1.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const images = { dog1, dog2, cat1, cat2, bird1, rabbit1, blog1, blog2, blog3 };

export type PetCategory = "Dogs" | "Cats" | "Birds" | "Rabbits";

export type Pet = {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: "Male" | "Female";
  vaccinated: boolean;
  category: PetCategory;
  image: string;
};

export const pets: Pet[] = [
  {
    id: "milo",
    name: "Milo",
    breed: "Golden Retriever",
    age: "4 months",
    gender: "Male",
    vaccinated: true,
    category: "Dogs",
    image: dog1,
  },
  {
    id: "bella",
    name: "Bella",
    breed: "Beagle",
    age: "2 years",
    gender: "Female",
    vaccinated: true,
    category: "Dogs",
    image: dog2,
  },
  {
    id: "luna",
    name: "Luna",
    breed: "Maine Coon Mix",
    age: "3 months",
    gender: "Female",
    vaccinated: true,
    category: "Cats",
    image: cat1,
  },
  {
    id: "oliver",
    name: "Oliver",
    breed: "Siamese",
    age: "1 year",
    gender: "Male",
    vaccinated: false,
    category: "Cats",
    image: cat2,
  },
  {
    id: "kiwi",
    name: "Kiwi",
    breed: "Sun Conure",
    age: "8 months",
    gender: "Female",
    vaccinated: true,
    category: "Birds",
    image: bird1,
  },
  {
    id: "coco",
    name: "Coco",
    breed: "Holland Lop",
    age: "6 months",
    gender: "Male",
    vaccinated: true,
    category: "Rabbits",
    image: rabbit1,
  },
];

export const groomingServices = [
  {
    name: "Bath & Spa",
    emoji: "🛁",
    price: 39,
    duration: "45 min",
    desc: "Hypoallergenic wash, deep conditioning and a warm blow-dry finish.",
  },
  {
    name: "Hair Styling",
    emoji: "✂️",
    price: 49,
    duration: "60 min",
    desc: "Breed-standard trims and creative cuts by certified stylists.",
  },
  {
    name: "Nail Trimming",
    emoji: "💅",
    price: 19,
    duration: "20 min",
    desc: "Gentle clipping and filing with a paw-pad moisture treatment.",
  },
  {
    name: "Ear Cleaning",
    emoji: "👂",
    price: 24,
    duration: "25 min",
    desc: "Vet-approved solution to prevent infection and irritation.",
  },
  {
    name: "Teeth Cleaning",
    emoji: "🦷",
    price: 34,
    duration: "30 min",
    desc: "Plaque removal and breath-fresh polish, no anaesthesia needed.",
  },
  {
    name: "Full Grooming",
    emoji: "✨",
    price: 89,
    duration: "120 min",
    desc: "The complete package — bath, style, nails, ears and teeth.",
  },
];

export type Product = {
  id: string;
  name: string;
  category: "Food" | "Toys" | "Accessories" | "Care";
  price: number;
  oldPrice?: number;
  rating: number;
  emoji: string;
  discount?: number;
};

export const products: Product[] = [
  { id: "p1", name: "Premium Dog Food", category: "Food", price: 42, oldPrice: 52, rating: 4.8, emoji: "🦴", discount: 20 },
  { id: "p2", name: "Grain-Free Cat Food", category: "Food", price: 38, rating: 4.7, emoji: "🐟" },
  { id: "p3", name: "Rope & Squeak Toy Set", category: "Toys", price: 18, oldPrice: 24, rating: 4.9, emoji: "🧸", discount: 25 },
  { id: "p4", name: "Leather Comfort Collar", category: "Accessories", price: 27, rating: 4.6, emoji: "🎀" },
  { id: "p5", name: "Orthopedic Cloud Bed", category: "Accessories", price: 96, oldPrice: 120, rating: 4.9, emoji: "🛏️", discount: 20 },
  { id: "p6", name: "Ceramic Slow Bowl", category: "Accessories", price: 22, rating: 4.5, emoji: "🥣" },
  { id: "p7", name: "Oatmeal Calm Shampoo", category: "Care", price: 16, rating: 4.8, emoji: "🧴" },
  { id: "p8", name: "Travel Carrier Backpack", category: "Accessories", price: 74, oldPrice: 89, rating: 4.7, emoji: "🎒", discount: 15 },
  { id: "p9", name: "Dental Chew Sticks", category: "Care", price: 14, rating: 4.4, emoji: "🪥" },
  { id: "p10", name: "Interactive Laser Toy", category: "Toys", price: 29, rating: 4.6, emoji: "🔦" },
];

export const testimonials = [
  {
    name: "Sofia Almeida",
    pet: "with Luna",
    rating: 5,
    quote:
      "The adoption process felt genuinely thoughtful. Luna came home vaccinated, calm and completely at ease.",
  },
  {
    name: "Daniel Okafor",
    pet: "with Milo",
    rating: 5,
    quote:
      "Grooming here is on another level. Milo actually gets excited when we pull into the parking lot.",
  },
  {
    name: "Hana Kimura",
    pet: "with Oliver",
    rating: 5,
    quote:
      "Booked a same-day vet appointment at 9pm. The team called back in minutes and Oliver was seen the next morning.",
  },
  {
    name: "Marcus Lane",
    pet: "with Bella",
    rating: 4,
    quote:
      "The shop's food subscription saves me a trip every month, and Bella's coat has never looked better.",
  },
];

export const blogPosts = [
  {
    slug: "grooming-at-home",
    title: "7 Grooming Habits That Keep Your Dog Spa-Fresh at Home",
    date: "May 12, 2026",
    category: "Grooming",
    excerpt:
      "Between salon visits, these simple routines protect your dog's coat, skin and nails without any stress.",
    image: blog1,
  },
  {
    slug: "nutrition-basics",
    title: "Reading Pet Food Labels: What Actually Matters",
    date: "April 28, 2026",
    category: "Nutrition",
    excerpt:
      "Protein first, fillers last. A vet-backed guide to decoding the ingredient panel in under two minutes.",
    image: blog2,
  },
  {
    slug: "annual-checkups",
    title: "Why Annual Check-Ups Catch 80% of Problems Early",
    date: "April 9, 2026",
    category: "Health",
    excerpt:
      "A yearly exam is the cheapest insurance you can buy for your pet. Here's what our vets look for.",
    image: blog3,
  },
];

export const faqs = [
  {
    q: "How long does the adoption process take?",
    a: "Most adoptions are completed within 48 hours. You'll meet the pet, complete a short home-fit questionnaire, and our team handles the paperwork and microchip transfer.",
  },
  {
    q: "Are all pets vaccinated before adoption?",
    a: "Every pet receives a full health screening. Pets marked as vaccinated are fully up to date; the few that aren't are scheduled for free vaccination within a week of adoption.",
  },
  {
    q: "Do you offer emergency veterinary care?",
    a: "Yes. Our clinic runs an on-call emergency line from 7am to 11pm daily, with a partner 24-hour hospital for overnight critical care.",
  },
  {
    q: "Can I book grooming and a vet visit on the same day?",
    a: "Absolutely — just mention it in your booking notes and we'll sequence both appointments so your pet only travels once.",
  },
  {
    q: "What is your shop's return policy?",
    a: "Unopened products can be returned within 30 days for a full refund. If your pet dislikes a food we stock, we'll swap it once free of charge.",
  },
];

export const stats = [
  { value: 12000, suffix: "+", label: "Happy Pets" },
  { value: 8500, suffix: "+", label: "Successful Adoptions" },
  { value: 250, suffix: "+", label: "Expert Vets" },
  { value: 4.9, suffix: "★", label: "Customer Rating", decimals: 1 },
];

export const galleryImages = [
  { src: dog1, alt: "Golden retriever puppy", span: "row-span-2" },
  { src: cat1, alt: "Tabby kitten", span: "" },
  { src: blog1, alt: "Dog being groomed at the spa", span: "" },
  { src: rabbit1, alt: "White lop-eared rabbit", span: "" },
  { src: bird1, alt: "Sun conure parrot", span: "row-span-2" },
  { src: cat2, alt: "Siamese cat", span: "" },
  { src: dog2, alt: "Beagle sitting", span: "" },
  { src: blog3, alt: "Veterinarian examining a dog", span: "" },
];