import React from 'react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 pt-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1 animate-float">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src="/profile.jpg" 
                    alt="Jay Patel - Full Stack Developer"
                    className="w-full h-full object-cover object-center rounded-full"
                  />
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-6 animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Hi, I'm{' '}
              <span className="text-gradient">Jay Patel</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-gray-600 font-medium">
              Full-Stack Developer
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Passionate about building secure, scalable web applications and creating clean, 
              user-friendly interfaces. Currently pursuing B.Tech in Computer Science at 
              Pandit Deendayal Energy University (PDEU).
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 px-4">
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <i className="fas fa-envelope mr-2"></i>
                Get In Touch
              </button>
              
              <button
                onClick={scrollToProjects}
                className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-blue-500 hover:text-blue-600 transform hover:scale-105 transition-all duration-200 bg-white/50 backdrop-blur-sm"
              >
                <i className="fas fa-code mr-2"></i>
                View My Work
              </button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 pt-8">
              <a 
                href="mailto:jayp3172004@gmail.com" 
                className="text-gray-600 hover:text-blue-600 transform hover:scale-110 transition-all duration-200"
                aria-label="Email"
              >
                <i className="fas fa-envelope text-2xl"></i>
              </a>
              <a 
                href="tel:+918799254168" 
                className="text-gray-600 hover:text-green-600 transform hover:scale-110 transition-all duration-200"
                aria-label="Phone"
              >
                <i className="fas fa-phone text-2xl"></i>
              </a>
              <a 
                href="https://www.linkedin.com/in/jaypatel56a56/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-800 transform hover:scale-110 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin text-2xl"></i>
              </a>
              <a 
                href="https://github.com/PatelJay-25" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transform hover:scale-110 transition-all duration-200"
                aria-label="GitHub"
              >
                <i className="fab fa-github text-2xl"></i>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
