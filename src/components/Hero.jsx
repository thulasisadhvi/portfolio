import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Parallax Elements */}
      <div className="absolute inset-0 z-0">
        <Parallax speed={-20} className="absolute top-20 left-10 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl mix-blend-screen" />
        <Parallax speed={10} className="absolute bottom-20 right-10 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
              Hello, I'm
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-4 leading-tight">
              Jane Doe
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-4xl font-bold text-slate-300 mb-6">
              Full Stack Developer
            </h3>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto md:mx-0">
              I build exceptional and accessible digital experiences for the web. Turning complex problems into beautiful, intuitive designs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a 
              href="#projects" 
              className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#" 
              className="group flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-full font-medium transition-all"
            >
              Resume
              <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Image/Avatar Parallax */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Parallax speed={5}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-72 h-72 md:w-96 md:h-96"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-full h-full rounded-full border-2 border-slate-700 overflow-hidden bg-slate-800 flex items-center justify-center">
                {/* Placeholder for Photo */}
                <span className="text-slate-500 font-medium flex flex-col items-center">
                  <svg className="w-24 h-24 mb-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  Your Photo Here
                </span>
              </div>
            </motion.div>
          </Parallax>
        </div>

      </div>
    </section>
  );
};

export default Hero;
