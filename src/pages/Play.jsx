import React from "react";
import ContactPage from "../components/ContactPage";
import Queen from "../assets/play/queen.jpg";
import Stanley from "../assets/play/stanley.jpg";
import Slocan from "../assets/play/slocan.jpg";
import North from "../assets/play/north.jpg";
import UBC from "../assets/play/ubc.jpg";
import Facebook from "../assets/play/fb.png";
import Meetup from "../assets/play/meetup.png";
import Youtube from "../assets/play/youtube.png";
import Coach from "../assets/play/coach.jpg";
import VTA from "../assets/play/VTA.jpg";

const CourtCard = ({ image, name, type }) => (
  <div className="card group overflow-hidden">
    <div className="aspect-[4/3] overflow-hidden">
      <img
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        src={image}
        alt={name}
      />
    </div>
    <div className="p-5">
      <span className="tag text-xs mb-2">{type}</span>
      <h4 className="font-heading font-bold text-lg text-white">{name}</h4>
    </div>
  </div>
);

const Play = () => {
  const outdoorCourts = [
    { image: Stanley, name: "Stanley Park", type: "Outdoor" },
    { image: Queen, name: "Queen Elizabeth Park", type: "Outdoor" },
    { image: Slocan, name: "Slocan Park", type: "Outdoor" },
  ];

  const indoorCourts = [
    { image: North, name: "North Vancouver Tennis Centre", type: "Indoor" },
    { image: UBC, name: "UBC Tennis Centre", type: "Indoor" },
  ];

  return (
    <div className="bg-dark">
      <section className="relative bg-playHeader bg-cover bg-center min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        <div className="container-custom relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white uppercase tracking-tight">
              Play<br />
              <span className="text-lime-400">Tennis</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-light-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="tag-dark mb-6">Locations</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight">
              Where Can We Play?
            </h2>
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-lime-400 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark">Outdoor Courts</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outdoorCourts.map((court) => (
                <div key={court.name} className="card-light group overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={court.image}
                      alt={court.name}
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-flex items-center px-3 py-1 bg-lime-400 text-dark text-xs font-semibold rounded-full mb-2">
                      {court.type}
                    </span>
                    <h4 className="font-heading font-bold text-lg text-dark">{court.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-heading font-bold text-dark">Indoor Courts</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
              {indoorCourts.map((court) => (
                <div key={court.name} className="card-light group overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={court.image}
                      alt={court.name}
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-flex items-center px-3 py-1 bg-dark text-white text-xs font-semibold rounded-full mb-2">
                      {court.type}
                    </span>
                    <h4 className="font-heading font-bold text-lg text-dark">{court.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Community</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white uppercase tracking-tight mb-4">
              Find Tennis<br />
              <span className="text-lime-400">Lovers</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Use social media to find tennis players nearby.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="card p-6 text-center">
              <div className="w-20 h-20 bg-lime-400/10 border border-lime-400/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <img className="w-10 h-10 object-contain" src={Facebook} alt="Facebook" />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-3">Facebook</h3>
              <p className="text-dark/60 text-sm leading-relaxed">
                Join{" "}
                <a href="https://www.facebook.com/groups/126873967398281/" target="_blank" rel="noreferrer" className="text-dark-400 hover:underline">
                  "Tennis Vancouver!"
                </a>
              </p>
            </div>

            <div className="card p-6 text-center">
              <div className="w-20 h-20 bg-lime-400/10 border border-lime-400/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <img className="w-10 h-10 object-contain" src={Meetup} alt="Meetup" />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-3">Meetup</h3>
              <p className="text-dark/60 text-sm leading-relaxed">
                Find tennis events at parks near you.
              </p>
            </div>

            <div className="card p-6 text-center">
              <div className="w-20 h-20 bg-lime-400/10 border border-lime-400/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <img className="w-10 h-10 object-contain" src={VTA} alt="VTA" />
              </div>
              <h3 className="text-xl font-heading font-bold text-dark mb-3">VTA</h3>
              <p className="text-dark/60 text-sm leading-relaxed">
                <a href="https://vtatennis.ca/" target="_blank" rel="noreferrer" className="text-dark-400 hover:underline">
                  Vancouver Tennis Association
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="tag mb-6">Improve</span>
            <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight">
              Level Up Your<br />
              <span className="text-lime-400">Skills</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img className="w-full h-full object-cover" src={Coach} alt="Tennis coaching" />
              </div>
              <div className="p-6">
                <span className="tag mb-3">In-Person</span>
                <h3 className="text-xl font-heading font-bold text-dark mb-3">Lessons & Coaches</h3>
                <p className="text-dark/60 leading-relaxed">
                  Find B.C. certificated coaches{" "}
                  <a href="https://www.tennisbc.org/coaching/tennis-professionals-association/" target="_blank" rel="noreferrer" className="text-lime-600 hover:underline">
                    here
                  </a>.
                </p>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img className="w-full h-full object-cover" src={Youtube} alt="Online content" />
              </div>
              <div className="p-6">
                <span className="tag mb-3">Online</span>
                <h3 className="text-xl font-heading font-bold text-dark mb-3">Online Content</h3>
                <p className="text-dark/60 leading-relaxed">
                  Check out{" "}
                  <a href="https://www.instagram.com/yuki1998takamura/" target="_blank" rel="noreferrer" className="text-lime-600 hover:underline">
                    Yuki Takamura
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactPage />
    </div>
  );
};

export default Play;
