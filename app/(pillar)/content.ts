export type LinkCategory = {
  href: string;
};

export type SocialPlatform =
  | "threads"
  | "instagram"
  | "youtube";

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialPlatform;
};

export type Product = {
  slug: string;
  title: string;
  linkCategory: LinkCategory[];
  image?: string;
};

export type Testimonial = {
  name: string;
  quote: string;
  role?: string;
};

export const content = {
  profile: {
    name: "Zain",
    initials: "Z",
    tagline: "Tech, AI, Finance, and Career",
    email: "z3eiy@gmail.com",
    location: "CITY",
    coordinates: "00.0000° N, 00.0000° W",
  },
  about: [
    "I create digital tools for people who prefer clear systems over busy workflows.",
    "[PLACEHOLDER] This section describes the person and their work in a few short paragraphs.",
  ],
  socials: [
    {
      label: "Threads",
      href: "https://www.threads.net/@iamzeiyn",
      icon: "threads",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/iamzeiyn/",
      icon: "instagram",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@iamzeiyn",
      icon: "youtube",
    },
  ] satisfies SocialLink[],
  products: [
    {
      slug: "1",
      title: "[PLACEHOLDER] Project planning template",
      image: "/assets/product1.png",
      linkCategory: [{ href: "" }],
    },
    {
      slug: "2",
      title: "[PLACEHOLDER] Independent work field guide",
      image: "/assets/product1.png",
      linkCategory: [{ href: "" }],
    },
    {
      slug: "3",
      title: "[PLACEHOLDER] Creator essentials bundle",
      image: "/assets/product1.png",
      linkCategory: [{ href: "" }],
    },
  ] satisfies Product[],
  included: ["PDF", "Figma", "Notion", "Canva"],
  testimonials: [] satisfies Testimonial[],
};
