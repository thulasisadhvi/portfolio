import { motion } from 'framer-motion';

const skillsData = [
  { category: "Machine Learning", items: ["Python", "Pandas", "Numpy", "Scikit-learn", "TensorFlow", "PyTorch", "Keras"] },
  { category: "Tools & Others", items: ["Git", "GitHub", "VS Code", "Docker", "Vercel"] },
  { category: "Deep Learning", items: ["CNN", "RNN", "NLP", "Transformers", "Autoencoders", "Generative Models", "Time Series Analysis", "Reinforcement Learning", "Transfer Learning", "Computer Vision"] }

];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-violet-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            Technologies I've worked with recently and use to build digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-700 shadow-xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-4">{skillGroup.category}</h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {skillGroup.items.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={itemVariants}
                    className="bg-slate-800 hover:bg-violet-600/20 hover:border-violet-500/50 border border-slate-700 text-slate-300 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
