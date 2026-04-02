"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import { Award, CheckCircle, Facebook, Instagram, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why Us",
          id: "why-us",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Clean Clean"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Professional Laundry & Dry Cleaning Services | Υπηρεσίες Καθαρισμού & Πλυντηρίου"
      description="Providing impeccable cleaning, care, and repairs for your clothes and blankets in Perea. | Παρέχουμε άψογο καθαρισμό, φροντίδα και επιδιορθώσεις για τα ρούχα και τις κουβέρτες σας στην Περαία."
      tag="Trusted Quality | Εγγυημένη Ποιότητα"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=1",
          imageAlt: "Dry Cleaning Shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=2",
          imageAlt: "Laundry Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=3",
          imageAlt: "Modern Laundry",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=4",
          imageAlt: "Professional Care",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=5",
          imageAlt: "Clean Clothes",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Based on 20+ Happy Customer Reviews"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Dry Cleaning | Στεγνό Καθάρισμα",
          description: "Specialized care for delicate fabrics and high-end garments.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/laundry-interior-isometric-composition_1284-20994.jpg?_wi=1",
            imageAlt: "Dry Cleaning Icon",
          },
          items: [
            {
              icon: Sparkles,
              text: "Gentle on Fabrics",
            },
            {
              icon: CheckCircle,
              text: "Stain Removal Specialist",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=6",
          imageAlt: "laundry service store front",
        },
        {
          id: "2",
          title: "Laundry Service | Υπηρεσίες Πλυντηρίου",
          description: "Fast and efficient washing for everyday wear and large items.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/laundry-interior-isometric-composition_1284-20994.jpg?_wi=2",
            imageAlt: "Laundry Icon",
          },
          items: [
            {
              icon: Zap,
              text: "Quick Turnaround",
            },
            {
              icon: CheckCircle,
              text: "Professional Folding",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-vector/laundry-interior-isometric-composition_1284-20994.jpg?_wi=3",
          imageAlt: "laundry service icons set",
        },
        {
          id: "3",
          title: "Clothing Repairs | Επιδιορθώσεις Ρούχων",
          description: "Professional alterations and repairs to extend your garment life.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-vector/laundry-interior-isometric-composition_1284-20994.jpg?_wi=4",
            imageAlt: "Repair Icon",
          },
          items: [
            {
              icon: Award,
              text: "Expert Tailoring",
            },
            {
              icon: CheckCircle,
              text: "Precision Finishing",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/lady-putting-clothes-washing-machine_23-2148387021.jpg?_wi=1",
          imageAlt: "smiling laundry staff professional",
        },
      ]}
      title="Our Services | Οι Υπηρεσίες μας"
      description="Comprehensive garment and textile care solutions."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Why Choose Clean Clean | Γιατί να μας Επιλέξετε"
      description="We treat every garment with the care it deserves, serving the Perea community with a smile."
      metrics={[
        {
          value: "5.0",
          title: "Star Rating",
        },
        {
          value: "20+",
          title: "Happy Reviews",
        },
        {
          value: "Fast",
          title: "Service Turnaround",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/lady-putting-clothes-washing-machine_23-2148387021.jpg?_wi=2"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Cleaning",
          name: "Textile Care",
          price: "Expert",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=7",
        },
        {
          id: "2",
          brand: "Cleaning",
          name: "Blankets",
          price: "Spotless",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=8",
        },
        {
          id: "3",
          brand: "Cleaning",
          name: "Garments",
          price: "Impeccable",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=9",
        },
        {
          id: "4",
          brand: "Cleaning",
          name: "Repairs",
          price: "Professional",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-buying-clothes_1098-21955.jpg?_wi=10",
        },
      ]}
      title="Our Work | Η Δουλειά μας"
      description="Impeccable quality in every stitch and wash."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How fast is your service? | Πόσο γρήγορη είναι η υπηρεσία σας;",
          content: "We offer prompt and immediate service for your convenience. | Προσφέρουμε άμεση εξυπηρέτηση για την άνεσή σας.",
        },
        {
          id: "2",
          title: "Do you provide repairs? | Κάνετε επιδιορθώσεις;",
          content: "Yes, we offer professional garment repairs alongside our cleaning services. | Ναι, προσφέρουμε επαγγελματικές επιδιορθώσεις ρούχων μαζί με τις υπηρεσίες καθαρισμού.",
        },
        {
          id: "3",
          title: "Are you economical? | Είναι οικονομικές οι τιμές;",
          content: "Yes, we are known for our excellent service at the best prices. | Ναι, είμαστε γνωστοί για την εξαιρετική εξυπηρέτηση στις καλύτερες τιμές.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/lady-putting-clothes-washing-machine_23-2148387021.jpg?_wi=3"
      title="Frequently Asked Questions | Συχνές Ερωτήσεις"
      description="Common answers to your cleaning needs."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch | Επικοινωνία"
      title="Visit Us Today | Επισκεφθείτε μας Σήμερα"
      description="Solonos 2, Perea. We look forward to cleaning your clothes! | Σόλωνος 2, Περαία. Ανυπομονούμε να καθαρίσουμε τα ρούχα σας!"
      imageSrc="http://img.b2bpic.net/free-photo/working-dry-cleaning-shop_1098-16155.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Clean Clean"
      copyrightText="© 2025 | Clean Clean Laundry"
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
