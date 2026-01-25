import React from "react";
import { Link } from "react-router-dom";
import LinkedIn from "../assets/linkedin-white.png";
import Facebook from "../assets/facebook-white.png";

const Footer = () => {
  const navLinks = [
    { name: "Gear", path: "/gear" },
    { name: "Play", path: "/play" },
    { name: "About", path: "/about" },
    { name: "Watch", path: "/watch" },
  ];

  const legalLinks = [
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-dark-100 border-t border-white/5">
      <div className="px-10">
        <div className="py-16 lg:py-20">
          <ul className="flex items-center justify-center gap-4 p-0">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-white/60 hover:text-lime-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.path}
                      className="text-white/60 hover:text-lime-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
          </ul>
              <div className="flex items-center justify-center gap-4 pt-6">
                <a
                  href="https://www.facebook.com/tomoyk113"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-lime-400 hover:border-lime-400 group transition-all"
                  aria-label="Facebook"
                >
                  <img className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:invert" src={Facebook} alt="" />
                </a>
                <a
                  href="https://www.linkedin.com/in/tomoyuki-fujii/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-lime-400 hover:border-lime-400 group transition-all"
                  aria-label="LinkedIn"
                >
                  <img className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:invert" src={LinkedIn} alt="" />
                </a>
              </div>
        </div>

        <div className="border-t border-white/5 py-6">
          <p className="text-white/40 text-sm text-center">
            @{new Date().getFullYear()} VTG all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
