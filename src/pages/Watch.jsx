import React, { useEffect, useState } from "react";
import ContactPage from "../components/ContactPage";
import Ao from "../assets/watch/ao.jpg";
import Rg from "../assets/watch/rg.jpg";
import Wb from "../assets/watch/wb.jpg";
import Uo from "../assets/watch/us.jpg";
import Atp from "../assets/watch/atp.png";
import Wta from "../assets/watch/wta.png";
import Van from "../assets/watch/vanopen.png";
import van1 from "../assets/watch/tennis1.jpg";
import van2 from "../assets/watch/tennis2.jpg";
import van3 from "../assets/watch/tennis3.jpg";
import van4 from "../assets/watch/tennis4.jpg";
import SimpleImageSlider from "react-simple-image-slider";
import useResizeObserver from "use-resize-observer";

const Watch = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const images = [van4, van2, van3, van1];
  const { ref, width = 1, height = 1 } = useResizeObserver();

  const grandSlams = [
    { image: Ao, name: "Australian Open", location: "Melbourne", timing: "January" },
    { image: Rg, name: "French Open", location: "Paris", timing: "May - June" },
    { image: Wb, name: "Wimbledon", location: "London", timing: "June - July" },
    { image: Uo, name: "US Open", location: "New York", timing: "Aug - Sept" },
  ];

  return (
    <div className="bg-dark">
      <section className="relative bg-watchHeader bg-cover bg-center min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        <div className="container-custom relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white uppercase tracking-tight">
              Watch<br />
              <span className="text-lime-400">Tennis</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-light-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="tag-dark mb-6">Major Events</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight">
              Grand Slam<br />Tournaments
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {grandSlams.map((slam) => (
              <div key={slam.name} className="card-light group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={slam.image}
                    alt={slam.name}
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-heading font-bold text-lg text-dark mb-1">{slam.name}</h4>
                  <p className="text-dark/60 text-sm mb-2">{slam.location}</p>
                  <span className="inline-flex items-center px-3 py-1 bg-lime-400 text-dark text-xs font-semibold rounded-full">
                    {slam.timing}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm bg-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Organizations</span>
            <h2 className="text-3xl md:text-4xl font-display text-white uppercase tracking-tight">
              ATP & WTA
            </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <div className="card p-8 text-center">
              <div className="w-40 h-24 mx-auto mb-4 flex items-center justify-center">
                <img className="max-w-full max-h-full object-contain" src={Atp} alt="ATP Logo" />
              </div>
              <h3 className="font-heading font-bold text-lg text-dark">ATP</h3>
              <p className="text-dark/60 text-sm">Association of Tennis Professionals</p>
            </div>

            <div className="card p-8 text-center">
              <div className="w-40 h-24 mx-auto mb-4 flex items-center justify-center">
                <img className="max-w-full max-h-full object-contain" src={Wta} alt="WTA Logo" />
              </div>
              <h3 className="font-heading font-bold text-lg text-dark">WTA</h3>
              <p className="text-dark/60 text-sm">Women's Tennis Association</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Local Events</span>
            <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight">
              Tournaments in<br />
              <span className="text-lime-400">Vancouver</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="card overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-8 lg:p-10 flex flex-col justify-center order-2 lg:order-1">
                  <div className="w-48 mb-6">
                    <img className="w-full" src={Van} alt="Odlum Brown VanOpen Logo" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-dark mb-4">
                    Odlum Brown VanOpen
                  </h3>
                  <p className="text-dark/60 leading-relaxed mb-6">
                    <a href="https://vanopen.com/" target="_blank" rel="noreferrer" className="text-lime-600 hover:underline">
                      The Odlum Brown VanOpen
                    </a>
                    {" "}is the largest professional tournament in Western Canada.
                  </p>
                  <a
                    href="https://vanopen.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-fit"
                  >
                    Visit Website
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                <div
                  ref={ref}
                  className="aspect-square lg:aspect-auto min-h-[300px] lg:min-h-[400px] bg-dark order-1 lg:order-2"
                >
                  <SimpleImageSlider
                    width={width}
                    height={height}
                    images={images}
                    showNavs={true}
                    showBullets={true}
                    navStyle={2}
                    navSize={40}
                    navMargin={20}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactPage />
    </div>
  );
};

export default Watch;
