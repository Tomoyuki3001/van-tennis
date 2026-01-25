import React from "react";
import ContactPage from "../components/ContactPage";
import Ball from "../assets/gear/ball.png";
import Racket from "../assets/gear/racket.jpg";
import Shoes from "../assets/gear/shoes.png";
import Wear from "../assets/gear/wear.jpg";
import Towel from "../assets/gear/towel.jpg";
import Rackets from "../assets/gear/rackets.jpg";
import String from "../assets/gear/string.jpg";
import RR from "../assets/gear/rr.jpg";
import K8 from "../assets/gear/k8.jpg";
import Tad from "../assets/gear/tad.png";

const Gear = () => {
  const essentialGear = [
    {
      image: Ball,
      name: "Tennis Balls",
      description: "Practice balls are sufficient. Replace old balls to prevent injuries.",
    },
    {
      image: Racket,
      name: "Rackets",
      description: "Choose the right weight and head size to improve faster.",
    },
    {
      image: Shoes,
      name: "Tennis Shoes",
      description: "Designed for side-to-side movement. Essential for proper footwork.",
    },
  ];

  const shops = [
    { image: RR, name: "Rackets & Runners", address: "3880 Oak St, Vancouver", link: "https://racketsandrunners.ca/" },
    { image: K8, name: "K8 Strings", address: "2800 East 1st Ave, Vancouver", link: "https://k8strings.com/" },
    { image: Tad, name: "Tad's Sporting Goods", address: "8570 Granville St, Vancouver", link: "https://tadssportinggoods.ca/" },
  ];

  return (
    <div className="bg-dark">
      <section className="relative bg-gearHeader bg-cover bg-center min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        <div className="container-custom relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white uppercase tracking-tight">
              Tennis<br />
              <span className="text-lime-400">Gear</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-light-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="tag-dark mb-6">Must Have</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight">
              What You Need
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {essentialGear.map((gear) => (
              <div key={gear.name} className="card-light p-6 h-full flex flex-col">
                <div className="h-48 flex items-center justify-center mb-4 bg-light-400 rounded-2xl p-4">
                  <img className="max-w-full max-h-full object-contain" src={gear.image} alt={gear.name} />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-heading font-bold text-lg text-dark">{gear.name}</h4>
                  <span className="inline-flex items-center px-2 py-0.5 bg-lime-400 text-dark text-xs font-semibold rounded-full">
                    Essential
                  </span>
                </div>
                <p className="text-dark/60 text-sm leading-relaxed">{gear.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Expert Tips</span>
            <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight">
              Selecting Rackets<br />
              <span className="text-lime-400">& Strings</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img className="w-full h-full object-cover" src={Rackets} alt="Tennis rackets" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-dark mb-4">
                  Racket Weight & Head Size
                </h3>
                <ul className="space-y-3 text-dark/60 text-sm">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-lime-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Beginners: around <span className="text-dark font-medium">280g</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-lime-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Head size: <span className="text-dark font-medium">100-110 inches</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img className="w-full h-full object-cover" src={String} alt="Tennis strings" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-dark mb-4">
                  String Type & Tension
                </h3>
                <ul className="space-y-3 text-dark/60 text-sm">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-lime-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-dark font-medium">Multifilament</span> for beginners
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-lime-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Tension: <span className="text-dark font-medium">45 lbs or less</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Local Shops</span>
            <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight">
              Tennis Shops in<br />
              <span className="text-lime-400">Vancouver</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {shops.map((shop) => (
              <a key={shop.name} href={shop.link} target="_blank" rel="noreferrer" className="card group overflow-hidden block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={shop.image}
                    alt={shop.name}
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-heading font-bold text-lg text-dark mb-1 group-hover:text-lime-400 transition-colors">
                    {shop.name}
                  </h4>
                  <p className="text-dark/60 text-sm flex items-start gap-1">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {shop.address}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactPage />
    </div>
  );
};

export default Gear;
