import React from 'react';

function App() {
  return (
    // Enhanced Base Background with a subtle radial gradient
    <div className="min-h-screen bg-[#050505] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] text-gray-200 font-sans selection:bg-cyan-500/30 pb-20 overflow-hidden">
      
      {/* Sticky Glass Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter flex items-center gap-2 cursor-pointer group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-violet-500 flex items-center justify-center text-white text-sm shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] transition-all duration-300">
              NK
            </span>
            <span className="group-hover:text-white transition-colors">Niranjan Kumar J</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm text-gray-400 font-medium">
            <a href="#home" className="text-white">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main id="home" className="max-w-6xl mx-auto px-6 pt-32 md:pt-40 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="md:col-span-7 space-y-8 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-800 bg-gray-900/40 text-cyan-400 text-xs font-semibold tracking-wide backdrop-blur-md shadow-lg">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            Available for Opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-white">
            Hello! I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 animate-gradient-x">Niranjan Kumar J</span> <br />
            Full-Stack <br />
            <span className="text-gray-300">Developer.</span>
          </h1>
          
          <p className="text-gray-400 leading-relaxed max-w-lg text-base md:text-lg font-light">
            A 2nd-year CSE student dedicated to crafting seamless web applications. I architect and build digital experiences—from responsive frontends to complex, real-time backend systems.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-5 pt-4">
            
            {/* 1. Download CV Button (Downloads the PDF) */}
            <a 
              href="/Resume.pdf" 
              download="Resume.pdf"
              className="inline-flex items-center justify-center bg-white text-black hover:bg-gray-200 px-8 py-3.5 rounded-full font-bold transition duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:-translate-y-1"
            >
              Download CV
            </a>

            {/* 2. Explore Work Button (Scrolls to Projects section) */}
            <a 
              href="#projects"
              className="group inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold transition-all duration-300 border border-gray-700 hover:border-cyan-500/50 hover:text-white bg-gray-900/30 backdrop-blur-sm gap-2 hover:bg-gray-800/50"
            >
              Explore Work
              {/* Animated Arrow SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            
          </div>
        </div>

        {/* Right Content - Floating Image Card */}
        <div className="md:col-span-5 relative mt-12 md:mt-0 flex justify-center md:justify-end group">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-violet-500/20 blur-[100px] -z-10 rounded-full group-hover:opacity-80 transition-opacity duration-700"></div>
          
          {/* Card with subtle floating animation (simulated with hover translate for now) */}
          <div className="w-[85%] max-w-sm aspect-[4/5] rounded-[2rem] border border-white/10 bg-[#121215]/80 p-2.5 transform md:rotate-2 hover:rotate-0 hover:-translate-y-3 transition-all duration-500 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Shimmer effect line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            
            <div className="w-full h-full rounded-3xl bg-[#0a0a0c] overflow-hidden relative flex items-center justify-center border border-white/5">
              <img src="/profile (4).jpeg" alt="Profile"  />
              
            </div>
          </div>
        </div>
      </main>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 mt-20 relative z-10 min-h-[85vh] flex flex-col justify-center">
        <div className="group bg-[#0a0a0c]/80 border border-white/5 hover:border-white/10 rounded-[2.5rem] p-8 md:p-14 backdrop-blur-xl relative overflow-hidden shadow-2xl transition-all duration-500">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-violet-500/20 transition-colors duration-700"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white flex items-center gap-4">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 text-sm font-black border border-white/10">01</span> 
            About Me
          </h2>
          
          <div className="text-gray-400 leading-relaxed text-base md:text-lg max-w-4xl space-y-6 font-light">
            <p>
              Hello! I'm a 2nd-year Computer Science Engineering student driven by a deep curiosity for how things work on the web. My journey into development started with a simple desire to build, and it quickly evolved into a strong passion for full-stack architecture.
            </p>
            <p>
              I believe that learning happens best by doing. That's why I'm currently focused on gaining practical industry experience through online web development internships, transforming theoretical knowledge into functional, user-centric solutions. Whether it's crafting a pixel-perfect frontend or writing clean backend logic, I enjoy every part of the process.
            </p>
            <p className="text-gray-300 font-medium">
              When I'm not debugging code, you can usually find me unwinding with mobile games or exploring the latest tech trends. I'm always eager to learn, build, and collaborate on exciting new projects!
            </p>
          </div>
        </div>
      </section>

     {/* Skills Section - Categorized & Premium */}
      <section id="skills" className="max-w-6xl mx-auto px-6 relative z-10 min-h-[85vh] flex flex-col justify-center py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white flex items-center gap-4">
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 text-sm font-black border border-white/10">02</span> 
          Tech Stack
        </h2>
        
        {/* Grid for categorized skills */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. Frontend Card */}
          <div className="group bg-[#0a0a0c]/80 border border-white/5 hover:border-cyan-500/30 rounded-[2rem] p-8 backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:-translate-y-2">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-500/10 text-cyan-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </span> 
              Frontend
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3'].map(skill => (
                <span key={skill} className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-gray-300 text-sm hover:text-cyan-400 hover:border-cyan-500/50 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* 2. Backend & DB Card */}
          <div className="group bg-[#0a0a0c]/80 border border-white/5 hover:border-violet-500/30 rounded-[2rem] p-8 backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] hover:-translate-y-2">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-violet-500/10 text-violet-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
              </span> 
              Backend & Database
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {['Node.js', 'Express.js', 'Java', 'MongoDB / SQL'].map(skill => (
                <span key={skill} className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-gray-300 text-sm hover:text-violet-400 hover:border-violet-500/50 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* 3. Tools & Core Card */}
          <div className="group bg-[#0a0a0c]/80 border border-white/5 hover:border-blue-500/30 rounded-[2rem] p-8 backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:-translate-y-2">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/10 text-blue-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </span> 
              Tools & Core
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {['Git & GitHub', 'Vercel / Hosting', 'Figma'].map(skill => (
                <span key={skill} className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-gray-300 text-sm hover:text-blue-400 hover:border-blue-500/50 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Projects Section - Real World Projects with Images */}
      <section id="projects" className="max-w-6xl mx-auto px-6 mt-32 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white flex items-center gap-4">
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 text-sm font-black border border-white/10">03</span> 
          Featured Work
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {[
            { title: "CSE Hub", description: "Study notes and searchable course modules for computer science students, with account registration and authentication.", repo: "CSE_Hub", demo: "https://cse-hub-iota.vercel.app/", stack: ["Next.js", "TypeScript", "MongoDB"] },
            { title: "DigiMart", description: "Electronics storefront prototype with product browsing, a local cart and simulated checkout.", repo: "digimart", demo: "https://digimart-teal.vercel.app/", stack: ["HTML", "CSS", "JavaScript"] },
            { title: "Restaurant Billing Demo", description: "Restaurant menu, cart, sample invoices and simulated payment flow.", repo: "Demo_Restaurant", demo: "https://demo-restaurant-ten-smoky.vercel.app/", stack: ["HTML", "CSS", "JavaScript"] },
            { title: "Recruiter Dashboard", description: "SWYNEX internship prototype with candidate review, status transitions, REST API integration and Playwright tests.", repo: "SWYNEX-Integrate-recruiter-dashboard", stack: ["React", "Express", "Playwright"] },
          ].map((project) => (
            <article key={project.repo} className="group flex flex-col min-h-64 bg-[#0a0a0c]/80 border border-white/5 hover:border-cyan-500/30 rounded-[2rem] p-6 shadow-lg transition-all">
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">{project.stack.map(technology => <span key={technology} className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{technology}</span>)}</div>
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                {project.demo ? <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:text-white">Live Demo</a> : <span className="text-xs text-amber-300">Demo under restoration</span>}
                <a href={`https://github.com/NiranjanKumar-J/${project.repo}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white">GitHub</a>
              </div>
            </article>
          ))}

          {/* Project 1: Snickers Rebranded Webpage */}
          <div className="group flex flex-col bg-[#0a0a0c]/80 border border-white/5 hover:border-cyan-500/30 rounded-[2rem] overflow-hidden backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:-translate-y-2">
            
            {/* Project Image Section */}
            <div className="w-full h-48 bg-[#121215] relative overflow-hidden border-b border-white/5">
              {/* Dark overlay for premium look */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent z-10 opacity-60 pointer-events-none"></div>
              
              {/* IMAGE TAG - Change the src name to match your actual image file in the public folder */}
              <img 
                src="/snickers.png" 
                alt="Snickers Rebranded Webpage" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">Snickers Rebranded Webpage</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                A modern, high-conversion landing page redesign for Snickers. Focused on interactive UI/UX elements, smooth scroll animations, and a vibrant brand aesthetic.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">React</span>
                <span className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">Tailwind CSS</span>
                <span className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">Framer Motion</span>
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                <a href="https://future-fs-03-amber.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:text-white">Live Demo</a>
                <a href="https://github.com/NiranjanKumar-J/FUTURE_FS_03.git" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                  GitHub <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Project 2: Namma Kadai (E-Commerce site) */}
          <div className="group flex flex-col bg-[#0a0a0c]/80 border border-white/5 hover:border-violet-500/30 rounded-[2rem] overflow-hidden backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] hover:-translate-y-2">
            
            {/* Project Image Section */}
            <div className="w-full h-48 bg-[#121215] relative overflow-hidden border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent z-10 opacity-60 pointer-events-none"></div>
              
              {/* IMAGE TAG */}
              <img 
                src="/nammakadai.png" 
                alt="Namma Kadai Platform" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">Namma Kadai</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                A full-stack e-commerce platform built for local businesses. Features account flows, a shopping cart, product filtering, and checkout.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">Node.js</span>
                <span className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Express</span>
                <span className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">MongoDB</span>
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                <a href="https://future-fs-02-pi-bice.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:text-white">Live Demo</a>
                <a href="https://github.com/NiranjanKumar-J/FUTURE_FS_02.git" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                  GitHub <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: EchoSyntax */}
          <div className="group flex flex-col bg-[#0a0a0c]/80 border border-white/5 hover:border-blue-500/30 rounded-[2rem] overflow-hidden backdrop-blur-sm transition-all duration-500 shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:-translate-y-2">
            
            {/* Project Image Section */}
            <div className="w-full h-48 bg-[#121215] relative overflow-hidden border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] to-transparent z-10 opacity-60 pointer-events-none"></div>
              
              {/* IMAGE TAG */}
              <img 
                src="/echosyntax.png" 
                alt="EchoSyntax Application" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">EchoSyntax</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                A voice-to-code hackathon prototype with code generation, explanations, an editor, and a compiler integration.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">JavaScript</span>
                <span className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">React</span>
                <span className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">API Integration</span>
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                <a href="https://echo-syntax-wb28.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 hover:text-white">Live Demo</a>
                <a href="https://github.com/NiranjanKumar-J/EchoSyntax.git" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                  GitHub <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section - Static Info with Clickable Socials */}
      <section id="contact" className="max-w-6xl mx-auto px-6 mt-32 relative z-10 mb-20">
        
        {/* Elegant Heading */}
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 text-center">
            Let's create something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">extraordinary.</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl text-base md:text-lg font-light">
            My inbox is always open. Whether you have a freelance opportunity, or just want to connect, feel free to reach out.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Contact Card (Large Left Card - STATIC) */}
          <div className="md:col-span-8 bg-[#0a0a0c]/80 border border-white/5 rounded-[2rem] p-8 md:p-10 backdrop-blur-sm shadow-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Subtle inner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="mb-10 relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Direct Contact</h3>
              <p className="text-gray-500">Drop me an email or give me a call directly.</p>
            </div>
            
            <div className="space-y-4 relative z-10">
              {/* Email Static Row (Not clickable) */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-5">
                  <span className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center border border-white/10 text-cyan-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </span>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-0.5">Email</p>
                    <p className="text-gray-200 font-semibold text-lg tracking-wide">niranjankumarj37@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* Phone Static Row (Not clickable) */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-5">
                  <span className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center border border-white/10 text-violet-400 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  </span>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-0.5">Phone</p>
                    <p className="text-gray-200 font-semibold text-lg tracking-wide">+91 63817 22116</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Stacked Cards) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            
            {/* Socials Grid Card (CLICKABLE LINKS) */}
            <div className="bg-[#0a0a0c]/80 border border-white/5 rounded-[2rem] p-8 backdrop-blur-sm shadow-xl flex-grow">
              <h3 className="text-xl font-bold text-white mb-6">Social Profiles</h3>
              <div className="grid grid-cols-2 gap-4">
                {/* LinkedIn Link */}
                <a href="https://www.linkedin.com/in/niranjankumarj/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 hover:bg-[#0077b5]/20 border border-white/5 hover:border-[#0077b5]/50 transition-all duration-300 group">
                  <span className="text-2xl font-black text-gray-400 mb-2 group-hover:text-[#0077b5] transition-colors">in</span>
                  <span className="text-sm text-gray-400 font-medium group-hover:text-white transition-colors">LinkedIn</span>
                </a>
                
                {/* GitHub Link */}
                <a href="https://github.com/NiranjanKumar-J" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 hover:bg-gray-800 border border-white/5 hover:border-gray-500 transition-all duration-300 group">
                  <span className="text-2xl font-black text-gray-400 mb-2 group-hover:text-white transition-colors">gh</span>
                  <span className="text-sm text-gray-400 font-medium group-hover:text-white transition-colors">GitHub</span>
                </a>
              </div>
            </div>

            {/* Availability / Status Card (Replaces Location) */}
            <div className="bg-gradient-to-br from-[#0a0a0c] to-white/5 border border-white/5 rounded-[2rem] p-8 backdrop-blur-sm shadow-xl flex items-center gap-5">
               <div className="w-14 h-14 rounded-full bg-black/50 flex items-center justify-center border border-white/10 shrink-0">
                  {/* Glowing Green Dot Animation */}
                  <span className="relative flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500"></span>
                  </span>
               </div>
               <div>
                 <p className="text-sm text-gray-500 font-medium mb-1">Current Status</p>
                 <p className="text-gray-200 font-bold tracking-wide">Available for Freelance</p>
                 {/* Optional: 'Open to Internships' nu kooda maathikkalam */}
               </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer Section */}
      <footer className="border-t border-white/5 py-10 text-center text-gray-500 text-sm relative z-10 bg-[#050505]">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="text-xl font-black tracking-tighter flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-default">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-violet-500 flex items-center justify-center text-white text-sm shadow-lg shadow-cyan-500/20">
              NK
            </span>
            <span className="text-white">Niranjan Kumar.</span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-medium">© {new Date().getFullYear()} @NiranjanKumar. All rights reserved.</p>
            <p className="text-xs opacity-60">Engineered with React & Tailwind</p>
          </div>
        </div>
      </footer>
      

    </div>
  );
}

export default App;