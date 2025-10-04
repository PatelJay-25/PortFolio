import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Software Development Intern – MERN Stack',
      company: 'Sukam Tech Lab, Ahmedabad',
      period: 'Jun – Jul 2025',
      description: 'Built full-stack web apps using React.js, Node.js, Express.js, MongoDB',
      achievements: [
        'Designed responsive UIs and integrated RESTful APIs',
        'Created secure backends with auth & database operations',
        'Collaborated on improving UI/UX with the design team'
      ],
      icon: 'fas fa-laptop-code',
      color: 'from-blue-500 to-purple-600'
    }
  ];

  const education = {
    degree: 'B.Tech in Computer Science',
    institution: 'Pandit Deendayal Energy University (PDEU)',
    period: 'Current',
    description: 'Pursuing Bachelor of Technology in Computer Science with focus on software development and emerging technologies.',
    icon: 'fas fa-graduation-cap',
    color: 'from-green-500 to-blue-600'
  };

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here's my professional experience and educational background that has shaped my skills and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="fas fa-briefcase text-blue-600 mr-3"></i>
              Experience
            </h3>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {/* Timeline line */}
                  {index !== experiences.length - 1 && (
                    <div className="absolute left-6 top-16 w-0.5 h-20 bg-gray-200"></div>
                  )}
                  
                  <div className="flex items-start">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${exp.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <i className={`${exp.icon} text-white text-lg`}></i>
                    </div>
                    
                    {/* Content */}
                    <div className="ml-6 flex-1">
                      <div className="bg-gradient-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                          <h4 className="text-xl font-bold text-gray-900">{exp.title}</h4>
                          <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                            {exp.period}
                          </span>
                        </div>
                        <h5 className="text-lg font-semibold text-gray-700 mb-3">{exp.company}</h5>
                        <p className="text-gray-600 mb-4">{exp.description}</p>
                        
                        <div className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <div key={achIndex} className="flex items-start">
                              <i className="fas fa-check-circle text-green-500 mt-1 mr-3 flex-shrink-0"></i>
                              <span className="text-gray-600">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <i className="fas fa-graduation-cap text-green-600 mr-3"></i>
              Education
            </h3>
            
            <div className="relative">
              <div className="flex items-start">
                {/* Icon */}
                <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${education.color} rounded-full flex items-center justify-center shadow-lg`}>
                  <i className={`${education.icon} text-white text-lg`}></i>
                </div>
                
                {/* Content */}
                <div className="ml-6 flex-1">
                  <div className="bg-gradient-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h4 className="text-xl font-bold text-gray-900">{education.degree}</h4>
                      <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                        {education.period}
                      </span>
                    </div>
                    <h5 className="text-lg font-semibold text-gray-700 mb-3">{education.institution}</h5>
                    <p className="text-gray-600">{education.description}</p>
                    
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        Data Structures
                      </span>
                      <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                        Algorithms
                      </span>
                      <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        Software Engineering
                      </span>
                      <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                        Database Systems
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Education Info */}
            <div className="mt-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Academic Focus</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <i className="fas fa-code text-blue-600 mr-3"></i>
                  <span className="text-gray-700">Software Development</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-database text-green-600 mr-3"></i>
                  <span className="text-gray-700">Database Management</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-brain text-purple-600 mr-3"></i>
                  <span className="text-gray-700">Data Structures</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-network-wired text-orange-600 mr-3"></i>
                  <span className="text-gray-700">Web Technologies</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;



