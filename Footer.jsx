import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-zinc-900 text-gray-300 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo or App Name */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-[#e576f1]">Mindmesh</h2>
            <p className="text-sm">Your partner in mental wellness</p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <Link to="/" className="hover:underline hover:text-[#e576f1]">
              Home
            </Link>
            <Link to="/features" className="hover:underline hover:text-[#e576f1]">
              Features
            </Link>
            <Link to="/benefits" className="hover:underline hover:text-[#e576f1]">
              Benefits
            </Link>
          </div>

         
          
        </div>

        {/* Copyright Section */}
        <div className="text-center mt-6 text-sm border-t border-teal-200 dark:border-gray-700 pt-4">
          © {new Date().getFullYear()} Mindmesh. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
