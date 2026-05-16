import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-square md:aspect-auto md:h-[500px] w-full bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center">
                {/* Placeholder Image */}
                <span className="text-slate-500 font-medium">Image of yourself coding or working</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:w-1/2 space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              Hello! I'm a passionate Full Stack Developer with a strong foundation in modern web technologies. I enjoy bridging the gap between engineering and design, combining my technical knowledge with an eye for detail to create beautiful, performant products.
            </p>
            <p>
              My journey in web development started back in 2020 when I tried to build a simple blog from scratch. Fast-forward to today, and I've had the privilege of building software for start-ups, scaling existing platforms, and contributing to open-source projects.
            </p>
            <p>
              Currently, I'm focused on building accessible, human-centered products and exploring the intersection of AI and frontend development. When I'm not at my computer, I'm usually reading, hiking, or exploring new coffee shops in the city.
            </p>
            
            <div className="pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-white">Location:</p>
                  <p>San Francisco, CA</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Email:</p>
                  <p>hello@janedoe.com</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
