import React, { useState } from 'react';
import project1 from '../../assets/781.png';
import project2 from '../../assets/782.png';
import project3 from '../../assets/783.png';
import project4 from '../../assets/784.png';
import project5 from '../../assets/488.jpg';
import project6 from '../../assets/786.png';


const projects = [
  {
    id: 1,
    title: "The Emerald Heights",
    location: "Downtown, Metro City",
    type: "Ongoing",
    image: project2
  },
  {
    id: 2,
    title: "Skyline Corporate Center",
    location: "Business District",
    type: "Completed",
    image: project1
  },
  {
    id: 3,
    title: "Modern Villa Retreat",
    location: "Green Valley",
    type: "Ongoing",
    image: project4
  },
  {
    id: 4,
    title: "Heritage Office Park",
    location: "East Side",
    type: "Completed",
    image: project6
  },
  {
    id: 5,
    title: "Coastal Luxury Condos",
    location: "Harbor Front",
    type: "Ongoing",
    image: project5
  },
  {
    id: 6,
    title: "Tech Plaza One",
    location: "Industrial Zone",
    type: "Completed",
    image: project3
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.type === filter);

  return (
    <section id="projects" className="section-padding bg-white mb-6">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-3">Our Portfolio</h4>
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-8">
            Featured Projects
          </h2>

          <div className="flex justify-center space-x-4 mb-12">
            {['All', 'Ongoing', 'Completed'].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-8 py-2 rounded-full font-semibold transition-all duration-300 ${filter === item
                  ? 'bg-primary text-secondary shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 flex flex-col justify-end">
                <span className="text-primary font-bold uppercase tracking-widest text-sm mb-2">{project.type}</span>
                <h3 className="text-white text-2xl font-bold mb-1">{project.title}</h3>
                <p className="text-slate-300">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
