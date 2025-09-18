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

const sections = [
  {
    title: "Support",
    items: [
      "111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.",
      "exclusive@gmail.com",
      "+88015-88888-9999",
    ],
  },
  {
    title: "Account",
    items: ["My Account", "Login / Register", "Cart", "Wishlist", "Shop"],
  },

  {
    title: "Quick Link",
    items: ["Privacy Policy", "Terms Of Use", "FAQ", "Contact"],
  },
  {
    title: "Download App",
    items: [],
  },
];

const items = [
  { name: "Facebook", icon: FaFacebook, link: "https://www.facebook.com/" },
  { name: "Instagram", icon: FaInstagram, link: "https://www.instagram.com/" },
  { name: "Twitter", icon: FaTwitter, link: "https://twitter.com/" },
  { name: "Twitch", icon: FaTwitch, link: "https://www.twitch.tv/" },
  { name: "Github", icon: FaGithub, link: "https://github.com/" },
];

const Footer = () => {
  return (
    <div className="w-full mt-24 bg-black text-gray-300 py-y px-2">
      <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-6 border-b-2 border-gray-600 py-8">
        <div className="col-span-2 pt-8 md:pt-2 ">
          <p className="font-bold uppercase text-2xl">Exclusive</p>
          <p className="py-4 text-xl">Subscribe</p>
          <p className="py-4 text-sm ">Get 10% off your first order</p>
          <form className="flex flex-col sm:flex-row">
            <Input
              className="w-full p-2 mr-4 rounded-md mb-4"
              type="email"
              placeholder="Enter email.."
            />
            <Button className="p-2 mb-4">
              <MdOutlineKeyboardDoubleArrowRight />
            </Button>
          </form>
        </div>
        {sections.map((section, index) => (
          <div key={index}>
            <h6 className=" text-xl font-medium uppercase py-2">
              {section.title}
            </h6>
            <ul>
              {section.items.map((item, i) => (
                <li key={i} className="py-1 text-sm text-white">
                  {item}
                </li>
              ))}
              {section.title === "Download App" && (
                <div className="flex justify-start gap-4 pt-4 text-2xl">
                  {items.map((x, index) => (
                    <a
                      key={index}
                      href={x.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <x.icon className="hover:text-white cursor-pointer" />
                    </a>
                  ))}
                </div>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col max-w-[1240px] px-2 py-4 mx-auto justify-between sm:flex-row text-center text-gray-500">
        <p className="py-4 mx-auto">Copyright Rimel 2022. All right reserved</p>
      </div>
    </div>
  );
};

export default Footer;
