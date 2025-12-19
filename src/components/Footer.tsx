import { Github, Mail, Code, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 dark:text-slate-400 border-t border-slate-800 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white dark:text-slate-100 font-bold text-lg mb-4 flex items-center">
              <Code className="w-5 h-5 mr-2" />
              About
            </h3>
            <p className="text-sm leading-relaxed">
              A no-code machine learning pipeline builder that empowers users to create and train ML models
              without writing a single line of code. Built with React, TypeScript, and modern ML algorithms.
            </p>
          </div>

          {/* Features Section */}
          <div>
            <h3 className="text-white dark:text-slate-100 font-bold text-lg mb-4">Features</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                6 Classification Algorithms
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                Data Preprocessing Tools
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-2"></span>
                Interactive Visualizations
              </li>
              <li className="flex items-center">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                Performance Metrics
              </li>
            </ul>
          </div>

          {/* Links Section */}
          <div>
            <h3 className="text-white dark:text-slate-100 font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-white dark:hover:text-slate-100 transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white dark:hover:text-slate-100 transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  User Guide
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white dark:hover:text-slate-100 transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  API Reference
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white dark:hover:text-slate-100 transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 dark:border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-2 text-red-500 fill-red-500" />
              <span>for ML enthusiasts</span>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="hover:text-white dark:hover:text-slate-100 transition-colors"
                onClick={(e) => e.preventDefault()}
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="hover:text-white dark:hover:text-slate-100 transition-colors"
                onClick={(e) => e.preventDefault()}
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="text-sm">
              © {currentYear} No-Code ML Pipeline Builder. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

