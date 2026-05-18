import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending....");
    const formData = new FormData(e.target);

    // Add your Web3Forms Access Key here
    formData.append("access_key", "8b565548-1ea7-4957-a46a-ef5bef390674");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully!");
      e.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-violet-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/3 space-y-8"
          >
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-6">Contact Info</h3>

              <div className="space-y-6">
                <a href="mailto:thulasichodapuneedi@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group">
                  <div className="bg-slate-800 p-3 rounded-full group-hover:bg-blue-900/30 transition-colors">
                    <Mail className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email Me</p>
                    <p className="font-medium truncate max-w-[180px] sm:max-w-xs">thulasichodapuneedi@gmail.com</p>
                  </div>
                </a>

                <a href="https://github.com/thulasisadhvi" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                  <div className="bg-slate-800 p-3 rounded-full group-hover:bg-slate-700 transition-colors">
                    <FaGithub className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">GitHub</p>
                    <p className="font-medium">://github.com</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/thulasi-sadhvi-chodapuneedi-7950022a0" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group">
                  <div className="bg-slate-800 p-3 rounded-full group-hover:bg-blue-900/30 transition-colors">
                    <FaLinkedin className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">LinkedIn</p>
                    <p className="font-medium">://linkedin.com</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:w-2/3"
          >
            {/* UPDATED: Added onSubmit handler */}
            <form className="bg-slate-900 p-8 rounded-2xl border border-slate-700 flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-400">Your Name</label>
                  {/* CRITICAL: Added name="name" attribute */}
                  <input type="text" id="name" name="name" required placeholder="John Doe" className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-400">Your Email</label>
                  {/* CRITICAL: Added name="email" attribute */}
                  <input type="email" id="email" name="email" required placeholder="john@example.com" className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-400">Subject</label>
                {/* CRITICAL: Added name="subject" attribute */}
                <input type="text" id="subject" name="subject" required placeholder="Hello there!" className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-400">Message</label>
                {/* CRITICAL: Added name="message" attribute */}
                <textarea id="message" name="message" rows="5" required placeholder="I'd love to talk about..." className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] mt-2 w-full md:w-auto self-start">
                Send Message <Send className="w-4 h-4" />
              </button>

              {/* Status Message Display */}
              {result && <p className="text-sm text-slate-400 mt-2">{result}</p>}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;