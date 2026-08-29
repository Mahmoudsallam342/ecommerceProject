"use client";

import React from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaTwitter,
  FaTwitch,
} from "react-icons/fa";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import Link from "next/link";

const sections = [
  {
    title: "Support",
    items: [
      "111 Bijoy sarani, Dhaka, DH 1515",
      "exclusive@support.com",
      "+88015-88888-9999",
    ],
  },
  {
    title: "Account",
    items: ["My Account", "Login / Register", "Cart", "Wishlist", "Shop"],
  },
  {
    title: "Quick Links",
    items: ["Privacy Policy", "Terms Of Use", "FAQ", "Contact"],
  },
  {
    title: "Download App",
    items: [],
  },
];

const socialItems = [
  { name: "Facebook", icon: FaFacebook, link: "https://www.facebook.com/" },
  { name: "Instagram", icon: FaInstagram, link: "https://www.instagram.com/" },
  { name: "Twitter", icon: FaTwitter, link: "https://twitter.com/" },
  { name: "Twitch", icon: FaTwitch, link: "https://www.twitch.tv/" },
  { name: "Github", icon: FaGithub, link: "https://github.com/" },
];

const Footer = () => {
  return (
    <footer className="w-full mt-24 bg-[#f6f6f2] text-[#5F5F5F] border-t border-[#e8e8e4] pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-[#e8e8e4]">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-xl font-bold tracking-tight text-[#2B2B2B]">
                EXCLUSIVE
              </span>
              <span className="text-xl font-bold text-[#FF9137]">.</span>
            </Link>
            <p className="text-sm font-medium text-[#2B2B2B]">
              Subscribe to our newsletter
            </p>
            <p className="text-sm text-[#5F5F5F]">
              Get 10% off your first order with exclusive offers and new drop updates.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 max-w-sm mt-1"
            >
              <Input
                className="bg-card h-10 rounded-xl border-[#e8e8e4]"
                type="email"
                placeholder="Enter your email..."
              />
              <Button
                size="icon"
                className="h-10 w-10 shrink-0 rounded-xl bg-[#FF9137] hover:bg-[#FF9137]/90 text-white"
              >
                <MdOutlineKeyboardDoubleArrowRight className="size-5" />
              </Button>
            </form>
          </div>

          {/* Navigation Columns */}
          {sections.map((section, index) => (
            <div key={index} className="flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B2B2B]">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-sm text-[#5F5F5F] hover:text-[#FF9137] transition-colors cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
                {section.title === "Download App" && (
                  <div className="flex flex-col gap-3 pt-1">
                    <p className="text-xs text-[#5F5F5F]">
                      Follow us on social media:
                    </p>
                    <div className="flex items-center gap-2 text-[#5F5F5F]">
                      {socialItems.map((x, idx) => (
                        <a
                          key={idx}
                          href={x.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={x.name}
                          className="p-2 rounded-xl bg-card border border-[#e8e8e4] hover:text-[#FF9137] hover:border-[#FFCC4D] hover:-translate-y-0.5 transition-all shadow-2xs"
                        >
                          <x.icon className="size-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5F5F5F]">
          <p>© {new Date().getFullYear()} Exclusive Store. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#FF9137] cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="hover:text-[#FF9137] cursor-pointer transition-colors">
              Terms of Service
            </span>
            <span className="hover:text-[#FF9137] cursor-pointer transition-colors">
              Security
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
