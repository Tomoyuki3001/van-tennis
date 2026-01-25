import React from "react";
import { Link } from "react-router-dom";
import TopImage from "../assets/top.jpg";
import Play from "../assets/home/play.jpg";
import Game from "../assets/home/game.jpg";
import Shop from "../assets/home/shopping.jpg";
import Profile from "../assets/home/profile.jpg";
import { ReactTyped } from "react-typed";
import Facebook from "../assets/home/facebook.png";
import LinkedIn from "../assets/home/linkedin.png";
import About from "../assets/home/about.jpg";

const Home = () => {
  return (
    <div className="bg-dark">
      <section className="relative min-h-screen">
        <div className="absolute inset-0">
          <img
            src={TopImage}
            alt="Tennis in Vancouver"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        </div>

        <div className="relative container-custom min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-36">
            <div className="max-w-2xl">

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white leading-none mb-6 uppercase tracking-tight">
                Where Your<br />
                <span className="text-lime-400">
                  <ReactTyped
                    strings={["Game", "Journey", "Passion"]}
                    typeSpeed={150}
                    loop
                    backSpeed={50}
                  />
                </span>
                <br />Starts
              </h1>

              <p className="text-lg text-white/60 leading-relaxed max-w-lg">
                This is a guide for anyone interested in playing tennis in Vancouver. I provided information on courts, gear, and help you connect from my own experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light-50">
        <div className="container-custom">
          <div className="flex flex-col text-center mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight">
                Why Choose VTG?
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/play" className="group card-light p-6 hover:shadow-card-hover">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-dark-50">
                <img
                  src={Play}
                  alt="Tennis Courts"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-2">Court Locations</h3>
              <p className="text-dark/60 text-sm mb-4">
                Find the best indoor and outdoor tennis courts across Vancouver.
              </p>
              <span className="inline-flex items-center text-dark font-semibold text-sm group-hover:text-lime-600 transition-colors">
                Learn More
                <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link to="/watch" className="group card-light p-6 hover:shadow-card-hover">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-dark-50">
                <img
                  src={Game}
                  alt="Tennis Tournaments"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-2">Watch Tournaments</h3>
              <p className="text-dark/60 text-sm mb-4">
                Follow Grand Slams and local Vancouver tennis events.
              </p>
              <span className="inline-flex items-center text-dark font-semibold text-sm group-hover:text-lime-600 transition-colors">
                Learn More
                <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link to="/gear" className="group card-light p-6 hover:shadow-card-hover">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-dark-50">
                <img
                  src={Shop}
                  alt="Tennis Gear"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-2">Tennis Gear</h3>
              <p className="text-dark/60 text-sm mb-4">
                Expert advice on rackets, strings, shoes and more especially for beginners.
              </p>
              <span className="inline-flex items-center text-dark font-semibold text-sm group-hover:text-lime-600 transition-colors">
                Learn More
                <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
                <img
                  src={About}
                  alt="Tennis in Vancouver"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-dark/20 to-transparent" />
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white uppercase tracking-tight mb-6">
                We Give Our<br />
                Best In Your<br />
                <span className="text-lime-400">Tennis Journey.</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                VTG (Vancouver Tennis Guide) helps anyone interested in tennis find the best courts, gear, and community in Vancouver. Whether you're a beginner or looking to improve, we've got you covered.
              </p>
              <Link to="/about" className="btn-outline">
                Learn More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-lime-400">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="flex justify-center items-center">
                  <div className="w-3/4 rounded-3xl overflow-hidden relative">
                    <img
                      className="w-full h-full object-cover"
                      src={Profile}
                      alt="Tomoyuki Fujii - Creator of VTG"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                  </div>
                </div>
              </div>

              <div>
                <span className="tag mb-6 text-dark">Meet the Creator</span>
                <h2 className="text-4xl md:text-5xl font-display text-dark uppercase tracking-tight mb-4">
                  Tomoyuki<br />
                  <span className="text-dark">Fujii</span>
                </h2>
                <p className="text-dark font-semibold mb-6">Software Developer & Tennis Enthusiast</p>

                <p className="text-black/60 leading-relaxed mb-4">
                  I started playing tennis at 15 and worked at{" "}
                  <a href="https://dunlopsports.com/tennis/" target="_blank" rel="noreferrer" className="text-dark hover:underline">
                    DUNLOP
                  </a>{" "}
                  and{" "}
                  <a href="https://www.babolat.ca" target="_blank" rel="noreferrer" className="text-dark hover:underline">
                    Babolat
                  </a>.
                </p>
                <p className="text-black/60 leading-relaxed mb-8">
                  VTG combines my programming skills and passion for tennis. I hope you find this resource helpful!
                </p>

                <Link to="/contact" className="btn-primary">
                  Get in Touch
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
