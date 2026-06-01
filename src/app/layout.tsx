import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'Foodie Bangladesh | Discover Your Next Fast Food Meal',
  description: 'Your ultimate local food guide in Bangladesh. Find the best fast food restaurants based on price, rating, distance, and cuisine type. Get personalized recommendations now!',
  keywords: ["fast food, restaurants, Bangladesh, food guide, recommendations, burger, pizza, Mexican, fried chicken, Dhaka, Gulshan, Jamalpur, budget food, top rated restaurants"],
  openGraph: {
    "title": "Foodie Bangladesh | Discover Your Next Fast Food Meal",
    "description": "Your ultimate local food guide in Bangladesh. Find the best fast food restaurants based on price, rating, distance, and cuisine type. Get personalized recommendations now!",
    "url": "https://www.foodiebd.com",
    "siteName": "Foodie Bangladesh",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-woman-holding-fast-food-burgers-wooden-trays-outdoor_169016-43534.jpg",
        "alt": "Delicious gourmet burger"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Foodie Bangladesh | Discover Your Next Fast Food Meal",
    "description": "Your ultimate local food guide in Bangladesh. Find the best fast food restaurants based on price, rating, distance, and cuisine type. Get personalized recommendations now!",
    "images": [
      "http://img.b2bpic.net/free-photo/young-woman-holding-fast-food-burgers-wooden-trays-outdoor_169016-43534.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
