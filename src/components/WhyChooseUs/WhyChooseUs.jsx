import React from 'react';
import {
  Users,
  Home,
  Building2,
  Palette,
  ShieldCheck
} from 'lucide-react';

const reasons = [
  {
    icon: <Users size={32} />,
    title: "100+ Skilled Workforce",
    description: "A dedicated team of professionals committed to delivering excellence in every construction phase."
  },
  {
    icon: <Home size={32} />,
    title: "70+ Residential Projects Completed",
    description: "Successfully delivered high-quality homes tailored to modern living standards and comfort."
  },
  {
    icon: <Building2 size={32} />,
    title: "12+ Commercial Projects",
    description: "Designing and constructing functional workspaces that drive business success."
  },
  {
    icon: <Palette size={32} />,
    title: "Unique Elevation Designs",
    description: "Modern architectural aesthetics that make your property truly stand out."
  },
  // {
  //   icon: <ShieldCheck size={32} />,
  //   title: "Strict Quality Control",
  //   description: "Rigorous standards and precision at every step to ensure long-lasting durability."
  // }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-secondary text-white mb-6">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3 text-left">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-3">Why Choose Us</h4>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              A Tradition of <span className="text-primary">Trust</span> and Quality
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              We don't just build structures; we build relationships. Our commitment to excellence is reflected in every brick we lay.
            </p>
            <div className="bg-primary h-2 w-24 rounded-full"></div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <div key={index} className="flex gap-6 p-4 rounded-xl hover:bg-white/5 transition-colors duration-300">
                <div className="text-primary shrink-0">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
