import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Online Examination System',
      description: 'A comprehensive platform with real-time features and anti-cheating mechanisms.',
      image: '/api/placeholder/600/400',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'Built using MERN Stack',
        'Implemented JWT authentication and role-based access',
        'Responsive UI with Tailwind CSS',
        'Designed scalable RESTful API architecture',
        'Developed secure exam experience'
      ],
      githubUrl: 'https://github.com/PatelJay-25/Online-Examination',
      period: 'Jan 2025 – Apr 2025',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      title: 'Study Notation Platform',
      description: 'An e-learning platform with dashboards for students, instructors, and admins.',
      image: '/api/placeholder/600/400',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'Developed with React.js, Node.js, Express.js, and MongoDB',
        'Built JWT-based authentication',
        'Created dynamic user dashboards using React Router',
        'Integrated Razorpay for online payments'
      ],
      githubUrl: 'https://github.com/PatelJay-25',
      period: 'Mar 2025 – Apr 2025',
      gradient: 'from-green-500 to-blue-600'
    },
    {
      id: 3,
      title: 'Imagify – AI Image Generator',
      description: 'A full-stack AI image generation platform where users can create images from text using credits.',
      image: '/api/placeholder/600/400',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
      features: [
        'Text-to-image generation',
        'Credit-based usage system',
        'Secure payments with Razorpay',
        'User auth & image history'
      ],
      githubUrl: 'https://github.com/PatelJay-25/TexttoImage',
      period: 'Recent Project',
      gradient: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in 
            full-stack development and modern web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <div className="text-center text-white">
                    <i className="fas fa-laptop-code text-6xl mb-4"></i>
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 text-xs font-semibold px-3 py-1 rounded-full text-gray-700">
                    {project.period}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {project.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <i className="fas fa-check-circle text-green-500 mt-1 mr-2 flex-shrink-0"></i>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <div className="flex justify-center">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gradient-to-r from-gray-700 to-gray-900 text-white py-3 px-6 rounded-lg font-semibold text-center hover:from-gray-800 hover:to-black transition-all duration-200 transform hover:scale-105 shadow-lg"
                  >
                    <i className="fab fa-github mr-2"></i>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <a 
            href="https://github.com/PatelJay-25" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-gray-700 to-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:from-gray-800 hover:to-black transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <i className="fab fa-github mr-2"></i>
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
