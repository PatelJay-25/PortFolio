import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: 'fab fa-linkedin', href: 'https://www.linkedin.com/in/jaypatel56a56/', color: 'hover:text-blue-400' },
    { name: 'GitHub', icon: 'fab fa-github', href: 'https://github.com/PatelJay-25', color: 'hover:text-gray-300' },
    { name: 'Email', icon: 'fas fa-envelope', href: 'mailto:jayp3172004@gmail.com', color: 'hover:text-red-400' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <button 
              onClick={scrollToTop}
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 mb-4"
            >
              Jay Patel
            </button>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Full-Stack Developer passionate about creating secure, scalable web applications 
              with modern technologies and clean, user-friendly interfaces.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : '_self'}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110 ${social.color}`}
                  aria-label={social.name}
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <i className="fas fa-envelope w-5 mr-3 text-blue-400"></i>
                <a href="mailto:jayp3172004@gmail.com" className="hover:text-white transition-colors duration-200">
                  jayp3172004@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="fas fa-phone w-5 mr-3 text-green-400"></i>
                <a href="tel:+918799254168" className="hover:text-white transition-colors duration-200">
                  +91 8799254168
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="fas fa-map-marker-alt w-5 mr-3 text-purple-400"></i>
                <span>Ahmedabad, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>© {currentYear} Jay Patel. All rights reserved.</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-gray-400 text-sm">
                <p>Designed by 
                  <span className="text-blue-400 font-semibold ml-1">Jay Patel UI/UX designer</span>
                </p>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
