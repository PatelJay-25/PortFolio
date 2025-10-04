import React from 'react';

const About = () => {
  const features = [
    {
      icon: 'fas fa-code',
      title: 'Full-Stack Development',
      description: 'Expertise in MERN stack with hands-on experience in React.js, Node.js, Express.js, and MongoDB.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Secure Applications',
      description: 'Building secure web applications with JWT authentication, role-based access control, and data protection.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Responsive Design',
      description: 'Creating responsive UIs with Tailwind CSS and modern design principles for optimal user experience.'
    },
    {
      icon: 'fas fa-database',
      title: 'Database Design',
      description: 'Designing scalable REST API architectures and efficient database operations for robust backend systems.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm a passionate Full-Stack Developer specializing in the MERN Stack, 
            currently pursuing B.Tech in Computer Science at Pandit Deendayal Energy University (PDEU).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Text content */}
          <div className="space-y-6 animate-slideInLeft">
            <h3 className="text-3xl font-bold text-gray-900">
              Passionate about building secure, scalable web applications
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              I have hands-on experience developing full-stack applications, 
              database design, intuitive UIs, and working with RESTful APIs. My 
              technical toolkit includes React.js, Node.js, Express.js, MongoDB, 
              Tailwind CSS, and more.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With a strong foundation in computer science and a growing 
              interest in UI/UX design, I focus on building products that are not 
              only functional but also visually engaging and easy to use.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded-full">
                <span className="text-blue-700 font-semibold">MERN Stack</span>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 px-4 py-2 rounded-full">
                <span className="text-green-700 font-semibold">RESTful APIs</span>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-2 rounded-full">
                <span className="text-purple-700 font-semibold">UI/UX Design</span>
              </div>
            </div>
          </div>

          {/* Right side - Image/Visual */}
          <div className="animate-slideInRight">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-md">
                    <i className="fas fa-laptop-code text-3xl text-blue-600 mb-2"></i>
                    <h4 className="font-semibold text-gray-900">Frontend</h4>
                    <p className="text-sm text-gray-600">React, Tailwind CSS</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md">
                    <i className="fas fa-server text-3xl text-green-600 mb-2"></i>
                    <h4 className="font-semibold text-gray-900">Backend</h4>
                    <p className="text-sm text-gray-600">Node.js, Express.js</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md">
                    <i className="fas fa-database text-3xl text-purple-600 mb-2"></i>
                    <h4 className="font-semibold text-gray-900">Database</h4>
                    <p className="text-sm text-gray-600">MongoDB, MySQL</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md">
                    <i className="fas fa-tools text-3xl text-orange-600 mb-2"></i>
                    <h4 className="font-semibold text-gray-900">Tools</h4>
                    <p className="text-sm text-gray-600">Git, Postman, VS Code</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-card rounded-xl p-6 shadow-lg hover:shadow-glow transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
                  <i className={`${feature.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;



