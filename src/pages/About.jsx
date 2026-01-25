import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/about/logo-black.png";
import Profile from "../assets/home/profile.jpg";
import Health from "../assets/about/health.png";
import Group from "../assets/about/group.png";
import ContactPage from "../components/ContactPage";

const About = () => {
  return (
    <div className="bg-dark">
      <section className="relative bg-aboutTop bg-cover bg-center min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        <div className="container-custom relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white uppercase tracking-tight">
              About<br />
              <span className="text-lime-400">VTG</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-light-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <span className="tag-dark mb-6">Our Mission</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight mb-8">
              What is VTG?
            </h2>
            <div className="mb-10">
              <img
                className="w-48 md:w-56 mx-auto"
                src={Logo}
                alt="Vancouver Tennis Guide Logo"
              />
            </div>
            <div className="space-y-6 text-lg text-dark/70 leading-relaxed max-w-2xl mx-auto">
              <p>
                VTG (Vancouver Tennis Guide) is designed for anyone interested in playing tennis in Vancouver, whether you're a beginner or looking to improve.
              </p>
              <p>
                We provide information on courts, gear advice, and help you connect with the tennis community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="w-3/4 rounded-3xl overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover"
                    src={Profile}
                    alt="Tomoyuki Fujii"
                  />
                </div>
              </div>
              <div>
                <span className="tag mb-6">Creator</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white uppercase tracking-tight mb-4">
                  About<br />
                  <span className="text-lime-400">Me</span>
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="text-xl font-heading font-bold text-white">Tomoyuki Fujii</h3>
                  <span className="text-white/40">—</span>
                  <span className="text-lime-400 font-medium">Software Developer</span>
                </div>

                <div className="space-y-4 text-white/60 leading-relaxed">
                  <p>
                    I started playing tennis at 15. After university, I worked at{" "}
                    <a href="https://dunlopsports.com/tennis/" target="_blank" rel="noreferrer" className="text-lime-400 hover:underline">
                      DUNLOP
                    </a>{" "}
                    and{" "}
                    <a href="https://www.babolat.ca" target="_blank" rel="noreferrer" className="text-lime-400 hover:underline">
                      Babolat
                    </a>. Now I'm studying programming in Vancouver.
                  </p>
                  <p>
                    VTG combines my coding skills and tennis passion. I hope it helps you!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Benefits</span>
            <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight">
              Tennis is a Key for...
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="card p-8 text-center">
              <div className="w-20 h-20 bg-lime-400/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-lime-400/20">
                <img className="w-12 h-12 invert" src={Health} alt="Health icon" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark mb-4">Health</h3>
              <p className="text-dark/60 leading-relaxed">
                Exercise through tennis keeps you physically and mentally healthy. It's a great gateway to other racquet sports too.
              </p>
            </div>
            <div className="card p-8 text-center">
              <div className="w-20 h-20 bg-lime-400/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-lime-400/20">
                <img className="w-12 h-12 invert" src={Group} alt="Social icon" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark mb-4">Social</h3>
              <p className="text-dark/60 leading-relaxed">
                Tennis requires a partner. Meet new people and build connections through the sport. Sports is a universal language.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactPage />
    </div>
  );
};

export default About;
