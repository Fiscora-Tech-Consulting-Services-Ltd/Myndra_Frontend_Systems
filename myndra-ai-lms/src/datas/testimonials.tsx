export interface Testimonial {
  id: number;
  message: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    message:
      "Myndra completely transformed my career. I landed a tech job in 3 months.",
    name: "Ikechukwu Arinze",
    role: "Frontend Developer",
  },
  {
    id: 2,
    message:
      "The structured learning paths made everything simple and practical.",
    name: "Sarah Johnson",
    role: "Product Manager",
  },
  {
    id: 3,
    message:
      "The AI courses are world-class. Highly recommended!",
    name: "David Lee",
    role: "AI Engineer",
  },
  {
    id: 4,
    message:
      "Certification prep was excellent and helped me pass on first attempt.",
    name: "Maria Gomez",
    role: "Cloud Architect",
  },
];