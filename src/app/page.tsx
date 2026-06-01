"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { MapPin, Star, Utensils, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="compact"
        sizing="large"
        background="blurBottom"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Picks",
          id: "#products",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7vwcfz"
      logoAlt="Foodie Bangladesh Logo"
      brandName="Foodie Bangladesh"
      bottomLeftText="Your Local Food Guide"
      bottomRightText="hello@foodiebd.com"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "downward-rays-static",
      }}
      title="Your Ultimate Guide to Fast Food in Bangladesh"
      description="Discover the best fast food restaurants near you, tailored to your budget and cravings. We make finding your next delicious meal effortless."
      tag="Craving something delicious?"
      buttons={[
        {
          text: "Get Recommendations",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-holding-fast-food-burgers-wooden-trays-outdoor_169016-43534.jpg?_wi=1",
          imageAlt: "Delicious gourmet burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chef-making-pizza-kitchen_1150-17794.jpg?_wi=1",
          imageAlt: "Appetizing pepperoni pizza",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-person-holding-plate-with-burger_23-2148784519.jpg",
          imageAlt: "Front view person holding plate with burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/teriyaki-chicken-burger_1339-3593.jpg",
          imageAlt: "teriyaki chicken burger",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pizza-slice-with-cheese-pull_23-2152021196.jpg",
          imageAlt: "Pizza slice with cheese pull",
        },
      ]}
      mediaAnimation="entrance-slide"
      rating={5}
      ratingText="Trusted by thousands of foodies"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Price Consideration",
          description: "Filter restaurants by your budget range to ensure you always find an affordable and satisfying meal.",
          bentoComponent: "reveal-icon",
          icon: Wallet,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7vwcfz",
          imageAlt: "food guide logo flat design",
        },
        {
          title: "Rating & Reviews",
          description: "See real user ratings and reviews to choose top-rated spots and avoid disappointment.",
          bentoComponent: "reveal-icon",
          icon: Star,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-holding-fast-food-burgers-wooden-trays-outdoor_169016-43534.jpg?_wi=2",
          imageAlt: "food guide logo flat design",
        },
        {
          title: "Distance & Proximity",
          description: "Locate the nearest fast food joints, making it easy to grab a quick bite wherever you are.",
          bentoComponent: "reveal-icon",
          icon: MapPin,
          imageSrc: "http://img.b2bpic.net/free-photo/chef-making-pizza-kitchen_1150-17794.jpg?_wi=2",
          imageAlt: "food guide logo flat design",
        },
        {
          title: "Cuisine Type",
          description: "From classic burgers to exotic Mexican, explore a wide array of cuisine types to satisfy any craving.",
          bentoComponent: "reveal-icon",
          icon: Utensils,
          imageSrc: "http://img.b2bpic.net/free-photo/man-enjoying-burger-while-being-home-alone_23-2149527980.jpg?_wi=1",
          imageAlt: "food guide logo flat design",
        },
      ]}
      title="Find Your Perfect Meal, Every Time"
      description="Our intelligent food guide helps you make informed decisions quickly. We consider what matters most to you for a truly personalized experience."
      tag="Smart & Personalized"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      imagePosition="left"
      title="How Our Food Guide Works"
      description="We simplify your food search by connecting you with the best local fast food restaurants. Tell us your preferences, and we'll do the rest."
      tag="Effortless Discovery"
      bulletPoints={[
        {
          title: "Share Your Cravings",
          description: "Simply tell us your location, budget, and desired cuisine type.",
        },
        {
          title: "Instant Recommendations",
          description: "Receive a curated list of top 3 restaurants that match your criteria.",
        },
        {
          title: "Enjoy Your Meal",
          description: "Head out and savor your perfect fast food experience, guided by us!",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-enjoying-burger-while-being-home-alone_23-2149527980.jpg?_wi=2"
      imageAlt="Person using a food delivery app on a smartphone"
      mediaAnimation="entrance-slide"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Burger Barn",
          name: "Classic Beef Burger",
          price: "BDT 250",
          rating: 5,
          reviewCount: "1,200 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-beef-burger-fries-sauce-with-beer-copy-space_23-2148784440.jpg",
          imageAlt: "Classic Beef Burger",
        },
        {
          id: "2",
          brand: "Pizza Palace",
          name: "Supreme Pizza",
          price: "BDT 750",
          rating: 4.5,
          reviewCount: "850 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/mozzarella-yummy-food-meat-oregano_1122-2444.jpg",
          imageAlt: "Supreme Pizza",
        },
        {
          id: "3",
          brand: "Taco Town",
          name: "Chicken Tacos",
          price: "BDT 180",
          rating: 4,
          reviewCount: "600 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-mushed-potato-dish-with-tomato-sauce-greens-dark-space_140725-95331.jpg",
          imageAlt: "Chicken Tacos",
        },
        {
          id: "4",
          brand: "Crispy Chicks",
          name: "Spicy Fried Chicken",
          price: "BDT 150",
          rating: 4.5,
          reviewCount: "1,500 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-from-afar-chicken-cream-notebook-appetizing-french-fries-chicken-ketchup-wooden-cutting-board-bowls-colorful-sauces-dark-table_140725-118577.jpg",
          imageAlt: "Spicy Fried Chicken",
        },
        {
          id: "5",
          brand: "Shawarma Spot",
          name: "Classic Chicken Shawarma",
          price: "BDT 200",
          rating: 4.5,
          reviewCount: "980 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/burrito-wooden-board-near-tomato-sauce-cardamom_23-2148254381.jpg",
          imageAlt: "Classic Chicken Shawarma",
        },
        {
          id: "6",
          brand: "Pasta Point",
          name: "Creamy Alfredo Pasta",
          price: "BDT 400",
          rating: 4,
          reviewCount: "720 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/pasta-with-mushrooms-tomato-with-cheese-topping_140725-3657.jpg",
          imageAlt: "Creamy Alfredo Pasta",
        },
      ]}
      title="Popular Fast Food Picks in Bangladesh"
      description="Explore some of the most loved and highly-rated fast food items available across various restaurants. Find your next favorite here!"
      tag="Top Rated & Delicious"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Nisha Rahman",
          role: "Student",
          company: "Dhaka University",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-t-letter_1149-1947.jpg",
          imageAlt: "Nisha Rahman",
        },
        {
          id: "2",
          name: "Aman Khan",
          role: "Software Engineer",
          company: "Tech Innovations",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/view-tasty-burger-with-cheese-meat_23-2150887954.jpg",
          imageAlt: "Aman Khan",
        },
        {
          id: "3",
          name: "Fatema Akter",
          role: "Marketing Manager",
          company: "BrandBoost BD",
          rating: 4.5,
          imageSrc: "http://img.b2bpic.net/free-photo/very-good-smiling-brunette-woman-shows-ok-okay-hand-sign-looking-satisfied-recommend-great-deal-pleased-with-quality-standing-white-background_176420-46695.jpg",
          imageAlt: "Fatema Akter",
        },
        {
          id: "4",
          name: "Robiul Islam",
          role: "Entrepreneur",
          company: "Local Bites",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-girl-sitting-restaurant_8353-7822.jpg",
          imageAlt: "Robiul Islam",
        },
        {
          id: "5",
          name: "Sumaiya Ahmed",
          role: "Chef",
          company: "Gourmet Kitchen",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/photo-pleased-dark-skinned-girl-smiles-positively-camera_273609-28711.jpg",
          imageAlt: "Sumaiya Ahmed",
        },
        {
          id: "6",
          name: "Kamal Hossain",
          role: "Food Blogger",
          company: "Dhaka Food Reviews",
          rating: 4.5,
          imageSrc: "http://img.b2bpic.net/free-photo/enjoying-street-food-fest_23-2151543839.jpg",
          imageAlt: "Kamal Hossain",
        },
      ]}
      kpiItems={[
        {
          value: "100K+",
          label: "Recommendations",
        },
        {
          value: "98%",
          label: "Satisfaction Rate",
        },
        {
          value: "500+",
          label: "Restaurants Listed",
        },
      ]}
      title="What Our Foodies Say"
      description="Don't just take our word for it! Hear from delighted users who found their ideal fast food spots using our guide."
      tag="Happy Customers"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "HungerStation",
        "Foodpanda",
        "Pathao Food",
        "Uber Eats",
        "Doorstep Delivery",
        "Swiggy",
        "Zomato",
      ]}
      title="Our Trusted Partners & Collaborations"
      description="We work with top food delivery platforms and local restaurants to bring you the most comprehensive and reliable recommendations."
      tag="Community Powered"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How do you choose the restaurants?",
          content: "Our recommendations are based on a combination of user ratings, proximity to your location, price range, and specified cuisine preferences.",
        },
        {
          id: "2",
          title: "Is this service free to use?",
          content: "Yes, our food recommendation service is completely free for users. We aim to help you discover great food without any extra cost.",
        },
        {
          id: "3",
          title: "Do you cover all areas of Bangladesh?",
          content: "We currently cover major cities like Dhaka, Chittagong, and Sylhet, with plans to expand to more locations soon. Please specify your location for accurate results.",
        },
        {
          id: "4",
          title: "Can I provide feedback on a restaurant?",
          content: "Absolutely! We highly encourage users to leave ratings and reviews after their dining experience to help others in the community.",
        },
        {
          id: "5",
          title: "How often are the restaurant listings updated?",
          content: "Our restaurant database and ratings are updated regularly to ensure you have access to the latest information and new eateries.",
        },
        {
          id: "6",
          title: "What if I don't like any of the recommendations?",
          content: "While we strive for accuracy, tastes vary. You can always adjust your preferences or try a different location to get new suggestions.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our food guide service? Find quick answers to common queries below."
      faqsAnimation="entrance-slide"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-static",
      }}
      text="Ready to find your next delicious fast food meal? Tell us your preferences, and we'll recommend the best spots just for you!"
      buttons={[
        {
          text: "Start Your Search",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Twitter",
              href: "https://twitter.com",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Foodie Bangladesh. All rights reserved."
      bottomRightText="Built with passion for food"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
