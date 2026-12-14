// src/pages/Sitemap.jsx

import React from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const sections = [
  {
    title: "Main Pages",
    links: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about-us" },
      { name: "Contact Us", path: "/contact-us" },
      { name: "Blog", path: "/blog" },
    ],
  },

  {
    title: "Modular Kitchen",
    links: [
      {
        name: "Modular Kitchen",
        path: "/modular-kitchen",
      },
      {
        name: "Modular Kitchen Manufacturer In Delhi",
        path: "/modular-kitchen-manufacturer-in-delhi",
      },
      {
        name: "Premium Modular Kitchen Interiors In Delhi",
        path: "/premium-modular-kitchen-interiors-in-delhi",
      },
      {
        name: "Modular Kitchen Interiors In Noida",
        path: "/modular-kitchen-interiors-in-noida",
      },
      {
        name: "Modular Kitchen Manufacturers In Mumbai",
        path: "/modular-kitchen-manufacturers-in-mumbai",
      },
    ],
  },

  {
    title: "Wardrobe Designs",
    links: [
      {
        name: "Wardrobe",
        path: "/wardrobe",
      },
      {
        name: "Custom Wardrobe Designers In Delhi",
        path: "/custom-wardrobe-designers-in-delhi",
      },
      {
        name: "Custom Wardrobe Designer In Gurgaon",
        path: "/custom-wardrobe-designer-in-gurgaon",
      },
      {
        name: "Top Custom Wardrobe Designer In Gurgaon",
        path: "/top-custom-wardrobe-designer-in-gurgaon",
      },
    ],
  },

  {
    title: "Interior Services",
    links: [
      {
        name: "Home Furniture Manufacturer In Delhi",
        path: "/home-furniture-manufacturer-in-delhi",
      },
      {
        name: "Home Furniture Manufacturer In Mumbai",
        path: "/home-furniture-manufacturer-in-mumbai",
      },
      {
        name: "Master Bedroom Interiors",
        path: "/architectural-master-bedroom-interiors-in-delhi",
      },
      {
        name: "Living Room",
        path: "/living-room",
      },
      {
        name: "Bathroom",
        path: "/bathroom",
      },
      {
        name: "Study Room Interior Designer In Delhi",
        path: "/study-room-interior-designer-in-delhi",
      },
      {
        name: "Kids Bedroom Designer Company",
        path: "/kids-bedroom-designer-company",
      },
      {
        name: "Kids Bedroom Designer Company In Delhi",
        path: "/kids-bedroom-designer-company-in-delhi",
      },
      {
        name: "Modular TV Unit",
        path: "/modular-tv-unit",
      },
      {
        name: "Pooja Room",
        path: "/pooja-room",
      },
      {
        name: "Pooja Room Interior Designer In Delhi",
        path: "/pooja-room-interior-designer-in-delhi",
      },
    ],
  },

  {
    title: "Blog Pages",
    links: [
      {
        name: "Small Modular Kitchen Designs",
        path: "/blog/small-modular-kitchen-designs",
      },
      {
        name: "Top Modular Kitchen Interiors In Noida",
        path: "/blog/top-modular-kitchen-interiors-in-noida-for-modern-elegant-homes",
      },
      {
        name: "Top Home Furniture Manufacturer In Delhi",
        path: "/blog/top-home-furniture-manufacturer-in-delhi",
      },
      {
        name: "Modular Kitchen Manufacturer In Delhi & Noida",
        path: "/blog/modular-kitchen-manufacturer-in-delhi-noida",
      },
      {
        name: "Best Home Furniture Manufacturer In Delhi & Mumbai",
        path: "/blog/best-home-furniture-manufacturer-in-delhi-mumbai",
      },
      {
        name: "Top Home Furniture Manufacturer In India",
        path: "/blog/top-home-furniture-manufacturer-in-india",
      },
      {
        name: "Modular Kitchen Interiors In Delhi",
        path: "/blog/modular-kitchen-interiors-in-delhi",
      },
      {
        name: "Modular Kitchen Manufacturer In Delhi",
        path: "/blog/modular-kitchen-manufacturer-in-delhi",
      },
      {
        name: "Custom Wardrobe Designer In Delhi",
        path: "/blog/custom-wardrobe-designer-in-delhi",
      },
      {
        name: "Home Interior Designing Company In India",
        path: "/blog/home-interior-designing-company-in-india",
      },
      {
        name: "Home Furniture Manufacturer In Delhi",
        path: "/blog/home-furniture-manufacturer-in-delhi",
      },
    ],
  },
];

const Sitemap = () => {
  return (
    <div className="bg-[#f8f8f8] min-h-screen py-16 px-4 md:px-8">
      <SEO
        title="Website Sitemap | Dfurniture"
        description="Explore Dfurniture’s interior design services, city pages and articles."
        url="https://www.dfurniture.in/sitemap"
      />
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Website Sitemap
          </h1>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore all pages of DFurniture from one place for easy navigation
            and better browsing experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-7 border border-gray-100"
            >
              <h2 className="text-2xl font-semibold text-black mb-6 border-b border-[#c19a6b] pb-3">
                {section.title}
              </h2>

              <ul className="space-y-4">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      to={link.path}
                      className="text-gray-700 hover:text-[#c19a6b] transition-all duration-300 hover:pl-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
