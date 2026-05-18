import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectsData = [
  {
    title: "Smart Attendance System",
    description: "Created an attendance system using face recognition to automate classroom attendance. The system captures faces through a webcam and marks presence in real time. Improved efficiency and reduced manual errors.",
    tech: ["Python", "OpenCV", "Face Recognition", "Flask", "ReactJS", "MongoDB"],
    github: "https://github.com/thulasisadhvi/attendence",
    live: "https://attendence-mu.vercel.app/",
    image: "/attendance.png"
  },
  {
    title: "Fair Pricing For Farmers",
    description: "Built a fair price prediction system for farmers to ensure transparent and equitable crop pricing. Developed and trained the machine learning model using historical data, contributing to agricultural support.",
    tech: ["Machine Learning", "Python", "Flask", "Data Analysis", "HTML", "CSS", "JavaScript", "PHP"],
    github: "https://github.com/sai1432-ss/SrkrHackathon",
    image: "/farmers.png"
  },
  {
    title: "Plant Disease Detection",
    description: "Developed a web-based plant disease detection system using image classification. Users can upload images to detect diseases and receive detailed feedback. Contributed to model implementation and frontend integration.",
    tech: ["Python", "ReactJS", "Deep Learning", "Data Analysis", "Flask"],
    github: "https://github.com/syamsundaryadla/crop-master",
    image: "/disease.png"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            Some of the recent projects I've built to solve real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300 flex flex-col h-full"
            >
              {/* Project Image Header */}
              <div className="h-48 bg-slate-700 relative overflow-hidden group-hover:opacity-90 transition-opacity">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs font-medium text-blue-300 bg-blue-900/30 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto pt-4 border-t border-slate-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    <FaGithub className="w-4 h-4" /> Code
                  </a>

                  {/* Conditional Rendering: Only shows if the 'live' property exists */}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;