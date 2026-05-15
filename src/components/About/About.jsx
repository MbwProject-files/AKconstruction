import React from 'react';
import { Check } from 'lucide-react';
import aboutImg from '../../assets/about.png';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden mb-6">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img src={aboutImg} alt="Construction Team" className="w-full h-auto object-cover" />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/20 rounded-2xl -z-0"></div>

            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-secondary text-white p-8 rounded-xl shadow-xl hidden md:block z-20">
              <div className="text-4xl font-bold text-primary mb-1">5+</div>
              <div className="text-sm uppercase tracking-wider text-slate-400">Years of Growth</div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-3">Who We Are</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6 leading-tight">
              Crafting <span className="text-primary italic">Structures</span> with Technical Precision.
            </h2>
            <div className="space-y-6 mb-8 text-slate-600 text-lg leading-relaxed">
              <p>
                AK Construction was founded in 2019 with a vision to provide dependable and high-quality construction services. The company is led by <span className="text-secondary font-bold">Ajith, a Civil Engineering graduate (B.E Civil Engineering)</span>, who brings strong technical knowledge and practical experience to every project.
              </p>
              <p>
                From the beginning, the focus has been on delivering structures that are not only visually appealing but also structurally strong and long-lasting. With a deep understanding of construction practices, materials, and site execution, AK Construction has steadily grown into a trusted name in the region.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "High construction standards",
                "Attention to detail in every stage",
                "Transparent communication",
                "On-time project completion"
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-1 rounded-full">
                    <Check className="text-primary" size={20} />
                  </div>
                  <span className="text-secondary font-semibold text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* <button className="flex items-center gap-3 px-10 py-4 bg-primary text-secondary font-black rounded-full shadow-lg hover:scale-105 transition-all">
               Professional Care <Check size={20} />
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
