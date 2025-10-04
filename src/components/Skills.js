import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: 'fas fa-code',
      color: 'from-blue-500 to-purple-600',
      skills: [
        { name: 'JavaScript', level: 90, icon: 'fab fa-js-square' },
        { name: 'Java', level: 85, icon: 'fab fa-java' },
        { name: 'C++', level: 80, icon: 'fas fa-code' },
        { name: 'HTML', level: 95, icon: 'fab fa-html5' },
        { name: 'CSS', level: 90, icon: 'fab fa-css3-alt' }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      icon: 'fas fa-layer-group',
      color: 'from-green-500 to-blue-600',
      skills: [
        { name: 'React.js', level: 90, icon: 'fab fa-react' },
        { name: 'Node.js', level: 85, icon: 'fab fa-node-js' },
        { name: 'Express.js', level: 85, icon: 'fas fa-server' },
        { name: 'Tailwind CSS', level: 90, icon: 'fas fa-palette' },
        { name: 'Bootstrap', level: 80, icon: 'fab fa-bootstrap' }
      ]
    },
    {
      title: 'Databases',
      icon: 'fas fa-database',
      color: 'from-purple-500 to-pink-600',
      skills: [
        { name: 'MongoDB', level: 85, icon: 'fas fa-leaf' },
        { name: 'MySQL', level: 80, icon: 'fas fa-database' },
        { name: 'Mongoose', level: 85, icon: 'fas fa-layer-group' }
      ]
    },
    {
      title: 'Developer Tools',
      icon: 'fas fa-tools',
      color: 'from-orange-500 to-red-600',
      skills: [
        { name: 'Git', level: 85, icon: 'fab fa-git-alt' },
        { name: 'GitHub', level: 85, icon: 'fab fa-github' },
        { name: 'VS Code', level: 90, icon: 'fas fa-code' },
        { name: 'Postman', level: 80, icon: 'fas fa-paper-plane' },
        { name: 'Docker', level: 70, icon: 'fab fa-docker' },
        { name: 'PyCharm', level: 75, icon: 'fas fa-code' }
      ]
    },
    {
      title: 'Design Tools',
      icon: 'fas fa-paint-brush',
      color: 'from-pink-500 to-purple-600',
      skills: [
        { name: 'Figma', level: 75, icon: 'fab fa-figma' },
        { name: 'Wireframing', level: 70, icon: 'fas fa-drafting-compass' },
        { name: 'Prototyping', level: 70, icon: 'fas fa-cube' },
        { name: 'UI/UX Design', level: 75, icon: 'fas fa-paint-brush' }
      ]
    }
  ];

  const getProgressColor = (level) => {
    if (level >= 90) return 'from-green-400 to-green-600';
    if (level >= 80) return 'from-blue-400 to-blue-600';
    if (level >= 70) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-red-600';
  };

  return (
    <section id="skills" className="py-20 bg-gradient-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Category Header */}
              <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
                <div className="flex items-center">
                  <i className={`${category.icon} text-2xl mr-4`}></i>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
              </div>

              {/* Skills List */}
              <div className="p-6 space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <i className={`${skill.icon} text-lg text-gray-600 mr-3 group-hover:text-blue-600 transition-colors duration-200`}></i>
                        <span className="font-semibold text-gray-900">{skill.name}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-600">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${getProgressColor(skill.level)} rounded-full transition-all duration-1000 ease-out`}
                        style={{ 
                          width: `${skill.level}%`,
                          animation: `progressLoad 2s ease-out ${skillIndex * 0.1}s both`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Summary */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Additional Expertise
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-shield-alt text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Security</h4>
              <p className="text-gray-600 text-sm">JWT Authentication, Data Protection</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-api text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">API Development</h4>
              <p className="text-gray-600 text-sm">RESTful APIs, Integration</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-mobile-alt text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Responsive Design</h4>
              <p className="text-gray-600 text-sm">Mobile-first, Cross-browser</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Collaboration</h4>
              <p className="text-gray-600 text-sm">Team Work, Version Control</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progressLoad {
          from {
            width: 0%;
          }
          to {
            width: var(--target-width);
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;



