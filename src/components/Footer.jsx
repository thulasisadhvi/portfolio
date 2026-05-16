const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="text-slate-400 text-sm">
          &copy; {currentYear} Jane Doe. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
          <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
        </div>
        
        <div className="text-slate-500 text-sm">
          Built with <span className="text-blue-500">React</span> & <span className="text-blue-400">Tailwind</span>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
