import React from "react";
import { Link } from "react-router-dom";

const ContactPage = () => {
  return (
    <section className="relative overflow-hidden bg-lime-400">
      <div className="container-custom py-16 lg:py-20">
        <div className="flex items-center justify-around">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-dark uppercase tracking-tight">
              Have Any Questions?
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="btn-dark whitespace-nowrap">
              Let's Talk!
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
