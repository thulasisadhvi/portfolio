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

                {/* UPDATED: Replaced placeholder span with this image tag */}
                <img
                  src="/image.png"
                  alt="Thulasi - Data Science Student"
                  className="w-full h-full object-cover object-center"
                />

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
              Hello! I am an enthusiastic engineering student pursuing a B.Tech in Data Science at Aditya Engineering College. I possess a strong foundation in core computer science principles, software engineering methodologies, and analytics.
            </p>
            <p>
              I specialize in building end-to-end intelligent systems, combining predictive machine learning models with functional, accessible full-stack web architectures. I enjoy bridging data science and software engineering to solve practical problems.
            </p>
            <p>
              Currently, I am deep-diving into advanced deep learning frameworks and focusing on optimizing responsive user interfaces. I aim to continuously engineer tools that translate data insights into seamless real-world applications.
            </p>

            <div className="pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-white">Education:</p>
                  <p>B.Tech Data Science</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Email:</p>
                  <p className="truncate">thulasichodapuneedi@gmail.com</p>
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