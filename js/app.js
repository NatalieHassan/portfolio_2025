const { useState, useEffect } = React;

// Icons components (Inline SVGs for reliability)
const MenuIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('line', { x1: 4, x2: 20, y1: 12, y2: 12 }),
  React.createElement('line', { x1: 4, x2: 20, y1: 6, y2: 6 }),
  React.createElement('line', { x1: 4, x2: 20, y1: 18, y2: 18 })
);
const XIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('path', { d: 'M18 6 6 18' }),
  React.createElement('path', { d: 'm6 6 12 12' })
);
const LinkedinIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }),
  React.createElement('rect', { width: 4, height: 12, x: 2, y: 9 }),
  React.createElement('circle', { cx: 4, cy: 4, r: 2 })
);
const MailIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('rect', { width: 20, height: 16, x: 2, y: 4, rx: 2 }),
  React.createElement('path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' })
);
const CodeIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('polyline', { points: '16 18 22 12 16 6' }),
  React.createElement('polyline', { points: '8 6 2 12 8 18' })
);
const DatabaseIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }),
  React.createElement('path', { d: 'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' }),
  React.createElement('path', { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' })
);
const NetworkIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('rect', { x: 16, y: 16, width: 6, height: 6, rx: 1 }),
  React.createElement('rect', { x: 2, y: 16, width: 6, height: 6, rx: 1 }),
  React.createElement('rect', { x: 9, y: 2, width: 6, height: 6, rx: 1 }),
  React.createElement('path', { d: 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3' }),
  React.createElement('path', { d: 'M12 12V8' })
);
const PhoneIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
);
const ExternalLinkIcon = () => React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
  React.createElement('path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
  React.createElement('polyline', { points: '15 3 21 3 21 9' }),
  React.createElement('line', { x1: 10, y1: 14, x2: 21, y2: 3 })
);

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return React.createElement('div', { className: 'min-h-screen flex flex-col' },
    // Navigation
    React.createElement('nav', { className: 'fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-200' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'flex justify-between h-16 items-center' },
          React.createElement('div', { className: 'flex-shrink-0 flex items-center' },
            React.createElement('span', { className: 'font-bold text-2xl tracking-tight text-slate-800' }, 'Natalie', React.createElement('span', { className: 'text-primary' }, 'Hassan'))
          ),
          React.createElement('div', { className: 'hidden md:flex space-x-8' }, navLinks.map(link => React.createElement('a', { key: link.name, href: link.href, className: 'text-slate-600 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors' }, link.name))),
          React.createElement('div', { className: 'md:hidden' },
            React.createElement('button', { onClick: toggleMenu, className: 'text-slate-600 hover:text-primary focus:outline-none' }, isOpen ? React.createElement(XIcon) : React.createElement(MenuIcon))
          )
        )
      ),
      isOpen && React.createElement('div', { className: 'md:hidden bg-white border-b border-slate-200' },
        React.createElement('div', { className: 'px-2 pt-2 pb-3 space-y-1 sm:px-3' }, navLinks.map(link => React.createElement('a', { key: link.name, href: link.href, onClick: () => setIsOpen(false), className: 'block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:text-primary hover:bg-slate-50' }, link.name)))
      )
    ),

    // Hero Section
    React.createElement('section', { className: 'pt-32 pb-16 md:pt-48 md:pb-32 px-4 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between' },
      React.createElement('div', { className: 'md:w-1/2 space-y-6 text-center md:text-left mt-8 md:mt-0' },
        React.createElement('div', { className: 'inline-block px-3 py-1 text-sm font-semibold text-primary bg-teal-50 rounded-full border border-teal-100' }, 'Based in Buffalo, NY'),
        React.createElement('h1', { className: 'text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight' }, 'Building robust ', React.createElement('br', null), React.createElement('span', { className: 'gradient-text' }, 'Digital Solutions')),
        React.createElement('p', { className: 'text-lg text-slate-600 max-w-lg mx-auto md:mx-0' }, 'Detail-oriented Software Engineer & Data Analyst transitioning from a dedicated career in operations. I combine technical problem-solving with a strong work ethic.'),
        React.createElement('div', { className: 'flex items-center justify-center md:justify-start space-x-4 pt-4' },
          React.createElement('a', { href: '#contact', className: 'px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-900/20' }, 'Contact Me'),
          React.createElement('a', { href: 'https://linkedin.com/in/nataliehassan', target: '_blank', rel: 'noopener noreferrer', className: 'p-3 text-slate-600 hover:text-[#0077b5] transition-colors border border-slate-200 rounded-lg hover:border-[#0077b5]' }, React.createElement(LinkedinIcon)),
          React.createElement('a', { href: 'mailto:nataliehassan@example.com', className: 'p-3 text-slate-600 hover:text-red-500 transition-colors border border-slate-200 rounded-lg hover:border-red-200' }, React.createElement(MailIcon))
        )
      ),
      React.createElement('div', { className: 'md:w-1/2 flex justify-center' },
        React.createElement('div', { className: 'relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-teal-100 to-sky-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-2xl' }, React.createElement('span', { className: 'text-6xl font-bold text-teal-800 opacity-20' }, 'NH'))
      )
    ),

    // About Section
    React.createElement('section', { id: 'about', className: 'py-16 bg-white' }, React.createElement('div', { className: 'max-w-4xl mx-auto px-4' }, React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mb-8 text-center' }, 'About Me'), React.createElement('div', { className: 'bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm' }, React.createElement('p', { className: 'text-slate-700 leading-relaxed text-lg' }, 'I am a detail-oriented and self-motivated programmer with excellent problem-solving skills and a technical mindset. As a collaborative team player, I have working knowledge of front-end programming and back-end languages, with the ability to partner with technology clients to support software engineering initiatives including application development and debugging tasks. I am an adaptive and flexible self-learner with up-to-date awareness of technology industry trends.')))),

    // Skills Section
    React.createElement('section', { id: 'skills', className: 'py-16 bg-slate-50' }, React.createElement('div', { className: 'max-w-7xl mx-auto px-4' }, React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mb-12 text-center' }, 'Technical Skills'), React.createElement('div', { className: 'grid md:grid-cols-3 gap-8' },
      React.createElement('div', { className: 'bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow' }, React.createElement('div', { className: 'w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4' }, React.createElement(CodeIcon)), React.createElement('h3', { className: 'text-xl font-bold text-slate-900 mb-4' }, 'Development'), React.createElement('div', { className: 'flex flex-wrap gap-2' }, ['JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'HTML/CSS', 'Bootstrap', 'MongoDB', 'SQL'].map(skill => React.createElement('span', { key: skill, className: 'px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium' }, skill)))),
      React.createElement('div', { className: 'bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow' }, React.createElement('div', { className: 'w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4' }, React.createElement(DatabaseIcon)), React.createElement('h3', { className: 'text-xl font-bold text-slate-900 mb-4' }, 'Data Analytics'), React.createElement('div', { className: 'flex flex-wrap gap-2' }, ['Pandas', 'NumPy', 'Tableau', 'Power BI', 'MS Excel', 'Data Visualization'].map(skill => React.createElement('span', { key: skill, className: 'px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium' }, skill)))),
      React.createElement('div', { className: 'bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow' }, React.createElement('div', { className: 'w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-4' }, React.createElement(NetworkIcon)), React.createElement('h3', { className: 'text-xl font-bold text-slate-900 mb-4' }, 'Networking & IT'), React.createElement('div', { className: 'flex flex-wrap gap-2' }, ['CCNA Certified', 'TCP/IP', 'VPN', 'Firewalls', 'Cisco Routers', 'Troubleshooting', 'Network Security'].map(skill => React.createElement('span', { key: skill, className: 'px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium' }, skill))))
    )),

    // Projects Section Placeholder
    React.createElement('section', { id: 'projects', className: 'py-16 bg-white' }, React.createElement('div', { className: 'max-w-7xl mx-auto px-4' }, React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mb-4 text-center' }, 'Featured Projects'), React.createElement('p', { className: 'text-center text-slate-600 mb-12 max-w-2xl mx-auto' }, 'A selection of projects demonstrating my skills in Full Stack Development and Data Analysis.'), React.createElement('div', { className: 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' },
      React.createElement('div', { className: 'group relative block bg-slate-50 rounded-xl overflow-hidden border border-slate-200' }, React.createElement('div', { className: 'h-48 bg-slate-200 flex items-center justify-center text-slate-400' }, '[Project Screenshot Placeholder]'), React.createElement('div', { className: 'p-6' }, React.createElement('h3', { className: 'text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors' }, 'MERN Stack Application'), React.createElement('p', { className: 'text-slate-600 text-sm mb-4' }, 'A full-stack web application built with MongoDB, Express, React, and Node.js. Features user authentication and CRUD operations.'), React.createElement('div', { className: 'flex gap-2 text-xs font-mono text-primary mb-4' }, React.createElement('span', null, 'React'), React.createElement('span', null, 'Node'), React.createElement('span', null, 'MongoDB')), React.createElement('a', { href: '#', className: 'inline-flex items-center text-sm font-semibold text-slate-900 hover:text-primary' }, 'View Code ', React.createElement(ExternalLinkIcon, { className: 'ml-1' })))),
      React.createElement('div', { className: 'group relative block bg-slate-50 rounded-xl overflow-hidden border border-slate-200' }, React.createElement('div', { className: 'h-48 bg-slate-200 flex items-center justify-center text-slate-400' }, '[Project Screenshot Placeholder]'), React.createElement('div', { className: 'p-6' }, React.createElement('h3', { className: 'text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors' }, 'Data Analytics Dashboard'), React.createElement('p', { className: 'text-slate-600 text-sm mb-4' }, 'Interactive visualization dashboard created using Tableau/Power BI to analyze trends in large datasets.'), React.createElement('div', { className: 'flex gap-2 text-xs font-mono text-primary mb-4' }, React.createElement('span', null, 'Tableau'), React.createElement('span', null, 'SQL'), React.createElement('span', null, 'Excel')), React.createElement('a', { href: '#', className: 'inline-flex items-center text-sm font-semibold text-slate-900 hover:text-primary' }, 'View Project ', React.createElement(ExternalLinkIcon, { className: 'ml-1' })))),
      React.createElement('div', { className: 'group relative block bg-slate-50 rounded-xl overflow-hidden border border-slate-200' }, React.createElement('div', { className: 'h-48 bg-slate-200 flex items-center justify-center text-slate-400' }, '[Project Screenshot Placeholder]'), React.createElement('div', { className: 'p-6' }, React.createElement('h3', { className: 'text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors' }, 'Network Security Simulation'), React.createElement('p', { className: 'text-slate-600 text-sm mb-4' }, 'A simulation project demonstrating firewall configuration and VPN setup within a Cisco environment.'), React.createElement('div', { className: 'flex gap-2 text-xs font-mono text-primary mb-4' }, React.createElement('span', null, 'Cisco Packet Tracer'), React.createElement('span', null, 'VPN')), React.createElement('a', { href: '#', className: 'inline-flex items-center text-sm font-semibold text-slate-900 hover:text-primary' }, 'View Details ', React.createElement(ExternalLinkIcon, { className: 'ml-1' }))))
    )),

    // Experience Section
    React.createElement('section', { id: 'experience', className: 'py-16 bg-slate-50' }, React.createElement('div', { className: 'max-w-4xl mx-auto px-4' }, React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mb-12 text-center' }, 'Professional Experience'), React.createElement('div', { className: 'space-y-8' }, React.createElement('div', { className: 'relative pl-8 border-l-2 border-slate-200 space-y-8' }, React.createElement('div', { className: 'relative' }, React.createElement('div', { className: 'absolute -left-[41px] w-5 h-5 rounded-full bg-primary border-4 border-slate-50' }), React.createElement('div', { className: 'bg-white p-6 rounded-xl border border-slate-200 shadow-sm' }, React.createElement('div', { className: 'flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2' }, React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'Bus Operator'), React.createElement('span', { className: 'text-sm text-slate-500 font-mono' }, 'Dec 2005 - July 2021')), React.createElement('div', { className: 'text-primary font-medium mb-4' }, 'Niagara Frontier Transit Authority'), React.createElement('ul', { className: 'list-disc list-inside text-slate-600 space-y-2' }, React.createElement('li', null, 'Maintained strict adherence to federal transit regulations and safety protocols.'), React.createElement('li', null, 'Managed fare transactions and financial reporting with accuracy.'), React.createElement('li', null, 'Demonstrated reliability and crisis management during traffic disruptions.'))))), React.createElement('div', { className: 'relative' }, React.createElement('div', { className: 'absolute -left-[41px] w-5 h-5 rounded-full bg-slate-300 border-4 border-slate-50' }), React.createElement('div', { className: 'bg-white p-6 rounded-xl border border-slate-200 shadow-sm' }, React.createElement('div', { className: 'flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2' }, React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'Customer Service Representative'), React.createElement('span', { className: 'text-sm text-slate-500 font-mono' }, 'April 1995 – Oct 2000')), React.createElement('div', { className: 'text-primary font-medium mb-4' }, 'HSBC Bank'), React.createElement('ul', { className: 'list-disc list-inside text-slate-600 space-y-2' }, React.createElement('li', null, 'Resolved customer inquiries regarding deposit accounts and financial products.'), React.createElement('li', null, 'Promoted bank services while ensuring compliance with best practices.'), React.createElement('li', null, 'Maintained high levels of customer satisfaction in a fast-paced environment.'))))))),

    // Education & Certs
    React.createElement('section', { id: 'education', className: 'py-16 bg-white' }, React.createElement('div', { className: 'max-w-6xl mx-auto px-4' }, React.createElement('h2', { className: 'text-3xl font-bold text-slate-900 mb-12 text-center' }, 'Education & Certifications'), React.createElement('div', { className: 'grid md:grid-cols-2 gap-6' }, React.createElement('div', { className: 'bg-slate-50 p-6 rounded-lg border border-slate-100' }, React.createElement('div', { className: 'text-sm text-primary font-bold uppercase tracking-wide mb-1' }, 'Certificate'), React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'MERN Stack Web Development'), React.createElement('p', { className: 'text-slate-700' }, 'CodeSquad, Boston, MA'), React.createElement('p', { className: 'text-slate-500 text-sm mt-2' }, 'Exp. Graduation: June 2025')),
    React.createElement('div', { className: 'bg-slate-50 p-6 rounded-lg border border-slate-100' }, React.createElement('div', { className: 'text-sm text-primary font-bold uppercase tracking-wide mb-1' }, 'Bachelor of Science'), React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'Information Systems'), React.createElement('p', { className: 'text-slate-700' }, 'SUNY Empire State University'), React.createElement('p', { className: 'text-slate-500 text-sm mt-2' }, 'Exp. Graduation: Dec 2028')),
    React.createElement('div', { className: 'bg-slate-50 p-6 rounded-lg border border-slate-100' }, React.createElement('div', { className: 'text-sm text-primary font-bold uppercase tracking-wide mb-1' }, 'Certificate'), React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'Data Analytics'), React.createElement('p', { className: 'text-slate-700' }, 'General Assembly, Buffalo, NY'), React.createElement('p', { className: 'text-slate-500 text-sm mt-2' }, 'Completed: April 2022')),
    React.createElement('div', { className: 'bg-slate-50 p-6 rounded-lg border border-slate-100' }, React.createElement('div', { className: 'text-sm text-primary font-bold uppercase tracking-wide mb-1' }, 'Certification'), React.createElement('h3', { className: 'text-xl font-bold text-slate-900' }, 'Cisco Certified Network Associate (CCNA)'), React.createElement('p', { className: 'text-slate-700' }, 'Cisco Systems')))),

    // Footer/Contact
    React.createElement('section', { id: 'contact', className: 'bg-slate-900 text-white py-16' }, React.createElement('div', { className: 'max-w-4xl mx-auto px-4 text-center' }, React.createElement('h2', { className: 'text-3xl font-bold mb-6' }, "Let's Work Together"), React.createElement('p', { className: 'text-slate-300 mb-8 text-lg' }, 'I am currently open to full-time opportunities in software development and data analysis.'), React.createElement('div', { className: 'flex flex-col md:flex-row justify-center items-center gap-6 mb-12' }, React.createElement('a', { href: 'mailto:natalie@example.com', className: 'flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full transition-all' }, React.createElement(MailIcon), React.createElement('span', null, 'natalie@example.com')), React.createElement('a', { href: 'https://linkedin.com/in/nataliehassan', target: '_blank', className: 'flex items-center space-x-2 bg-[#0077b5] hover:bg-[#005582] px-6 py-3 rounded-full transition-all' }, React.createElement(LinkedinIcon), React.createElement('span', null, 'LinkedIn Profile')), React.createElement('div', { className: 'flex items-center space-x-2 bg-white/10 px-6 py-3 rounded-full text-slate-300' }, React.createElement(PhoneIcon), React.createElement('span', null, 'Available upon request'))), React.createElement('div', { className: 'border-t border-slate-800 pt-8 text-sm text-slate-500' }, `© ${new Date().getFullYear()} Natalie Hassan. Built with React & Tailwind CSS.`)))

);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
