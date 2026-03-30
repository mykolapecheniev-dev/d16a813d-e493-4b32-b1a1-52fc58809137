"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Coffee, Leaf } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Buk"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Buk: Your Daily Ritual"
      description="Handcrafted coffee, locally roasted beans, and a community space designed to slow you down. Start your morning with us."
      kpis={[
        {
          value: "12",
          label: "Origin Beans",
        },
        {
          value: "20+",
          label: "Local Pastries",
        },
        {
          value: "5k",
          label: "Happy Guests",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Find Us",
          href: "#contact",
        },
      ]}
      imageSrc="https://pixabay.com/get/g268f25bdd1d06821c71d61e488acb152a9455c538a0c87152cbdbccaf9d683eb7bc0013c2aa3dd5faa826750d01cbdc8db0c4dc5067b00a6672b2d9a0bc2e7f4_1280.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://pixabay.com/get/gd3f136d8964bed714325608812fdf9bc8628126818f6a68f084ab4475b2d3b71c0a410bb84fda6ec3b673ab1785803bb4825ec9cc9aeab3079443dfd1284e249_1280.jpg",
          alt: "Customer 1",
        },
        {
          src: "https://pixabay.com/get/g11fec943084ebed327a08c1bddedaa722b755a1c6d9322deff13b09059b7f309343a86cd0aefb9b8491ea80f359f9a2853e5f357e1f7bfacacee53759821245d_1280.jpg",
          alt: "Customer 2",
        },
        {
          src: "https://pixabay.com/get/g1930e319a99c7bf39a47fceb98081c6b985c767924124d01193e5839ab4350222c8d5a266cc39658d0836f904384a426fede7759278a60dd81b87da7f3ac3f0f_1280.jpg",
          alt: "Customer 3",
        },
        {
          src: "https://pixabay.com/get/g582867e34e6c5845a2b617e07047986ae44eb7e1d8be9ad2ce56801572a21e246e0d4b74589de47392a6b98966f0333bc5dee9c76bf84cedda8406ac777f2ed1_1280.jpg",
          alt: "Customer 4",
        },
        {
          src: "https://pixabay.com/get/g268f25bdd1d06821c71d61e488acb152a9455c538a0c87152cbdbccaf9d683eb7bc0013c2aa3dd5faa826750d01cbdc8db0c4dc5067b00a6672b2d9a0bc2e7f4_1280.jpg",
          alt: "Customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Locally Roasted",
        },
        {
          type: "text-icon",
          text: "Fair Trade",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Daily Fresh",
        },
        {
          type: "text-icon",
          text: "Artisanal",
          icon: Coffee,
        },
        {
          type: "text",
          text: "Community First",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Why Buk Coffee?"
      description="We believe coffee is more than caffeine; it's a conversation. Buk started in a small kitchen, roasting beans for friends, and grew into a space where every cup tells a story of quality, sustainability, and patience."
      bulletPoints={[
        {
          title: "Sustainably Sourced",
          description: "We partner directly with farmers ensuring fair wages and ethical practices.",
        },
        {
          title: "Small-Batch Roasting",
          description: "Roasted right here in the city to ensure the freshest flavor profile.",
        },
        {
          title: "Community Focus",
          description: "More than a shop, we host local artists and neighborhood events.",
        },
      ]}
      imageSrc="https://pixabay.com/get/g5be35f5dde075521c6641542c3ab85d1463aaa0b1b40e475c4e11e988dc4fc5eeaef08505e4b427302c00664d66c5cfab4c64d0220acc3c4314786c492074376_1280.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "House Latte",
          price: "$4.50",
          imageSrc: "https://pixabay.com/get/ga5ef5547a8bc5c3a1b184aaafb312e13401d164ccfbc09a0369033243a226252db9e876fb503c39c65cb9e99ca9f8638165abaf28817c3a987b3a00590a34474_1280.jpg",
        },
        {
          id: "p2",
          name: "Ethiopian Pour-over",
          price: "$6.00",
          imageSrc: "https://pixabay.com/get/gb96d9f8cabcb77c9311a7533764a9befb9ad82e8cbdfa0c6c89cf093051b23d7b06baac56d9ff5e69c240f5c49e0c28cbef4c096e9df0f970c31bbc8ecf1243e_1280.jpg",
        },
        {
          id: "p3",
          name: "Signature Blueberry Muffin",
          price: "$3.75",
          imageSrc: "https://pixabay.com/get/g6803fbc69e12fed511bf73ed4016e9a0d777652163ed93a02792530f8de91fc2c67b7eef37c32bc91749a936e5c61bb6b98a3a28dc60ff4a17f603ec2066ac1c_1280.jpg",
        },
      ]}
      title="Our Signature Menu"
      description="From single-origin pours to house-made treats, discover what makes our daily menu special."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          imageSrc: "https://pixabay.com/get/gd3f136d8964bed714325608812fdf9bc8628126818f6a68f084ab4475b2d3b71c0a410bb84fda6ec3b673ab1785803bb4825ec9cc9aeab3079443dfd1284e249_1280.jpg?_wi=1",
        },
        {
          id: "2",
          name: "James Chen",
          imageSrc: "https://pixabay.com/get/g11fec943084ebed327a08c1bddedaa722b755a1c6d9322deff13b09059b7f309343a86cd0aefb9b8491ea80f359f9a2853e5f357e1f7bfacacee53759821245d_1280.jpg",
        },
        {
          id: "3",
          name: "Elena Rodriguez",
          imageSrc: "https://pixabay.com/get/g1930e319a99c7bf39a47fceb98081c6b985c767924124d01193e5839ab4350222c8d5a266cc39658d0836f904384a426fede7759278a60dd81b87da7f3ac3f0f_1280.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          imageSrc: "https://pixabay.com/get/g582867e34e6c5845a2b617e07047986ae44eb7e1d8be9ad2ce56801572a21e246e0d4b74589de47392a6b98966f0333bc5dee9c76bf84cedda8406ac777f2ed1_1280.jpg",
        },
        {
          id: "5",
          name: "Alex Smith",
          imageSrc: "https://pixabay.com/get/gd3f136d8964bed714325608812fdf9bc8628126818f6a68f084ab4475b2d3b71c0a410bb84fda6ec3b673ab1785803bb4825ec9cc9aeab3079443dfd1284e249_1280.jpg?_wi=2",
        },
      ]}
      cardTitle="Loved by Locals"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Visit Us"
      title="Come Say Hello"
      description="Find Buk Coffee on 123 Maple Street. Open daily from 7 AM to 6 PM."
      buttons={[
        {
          text: "Get Directions",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://pixabay.com/get/g8c55aa586cf4469c82b51c2beacc514a147c2d1fc09e3adfac949cb0ce79fc7256b7638bc37fb9c6963f0c94a928af4171164e6f12d28e42d790eb436cf7adbe_1280.jpg"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Buk Coffee"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
