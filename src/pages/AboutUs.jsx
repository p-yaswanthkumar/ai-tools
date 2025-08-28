import React from "react";
import abouthero from '../assets/aboutbg.mp4';
import { useTheme } from "../context/ThemeContext";
import ourvalues from '../assets/our values.jpeg';
import empathyImg from '../assets/empathy.jpeg';
import defineImg from '../assets/define.jpeg';
import ideasImg from '../assets/ideas.jpeg';
import feedbackImg from '../assets/feedback.jpeg';
import prototypeImg from '../assets/prototype.jpeg';
import testImg from '../assets/test.jpeg';
import { useScrollToTop } from '../hooks/useScrollToTop';
import awards from '../assets/awards.jpg';

const AboutUs = () => {
  const { theme } = useTheme();
  
  // Scroll to top when component mounts
  useScrollToTop();

  const growthYears = [
    {
      year: "2020",
      title: "PLATFORM LAUNCH",
      description: "Launched our first AI tools platform with 10 core solutions",
      icon: "🚀"
    },
    {
      year: "2021", 
      title: "AI EXPANSION",
      description: "Expanded to 25+ AI tools and reached 500+ users",
      icon: "💡"
    },
    {
      year: "2022",
      title: "GLOBAL REACH", 
      description: "Served 1000+ clients across 10+ countries",
      icon: "📈"
    },
    {
      year: "2023",
      title: "INNOVATION HUB",
      description: "Launched AI Innovation Hub with 50+ cutting-edge tools",
      icon: "🔬"
    },
    {
      year: "2024",
      title: "ENTERPRISE FOCUS",
      description: "Partnered with Fortune 500 companies",
      icon: "🌍"
    },
    {
      year: "2025",
      title: "QUANTUM AI",
      description: "Pioneering next-generation AI solutions",
      icon: "⚡"
    }
  ];
  const VisionSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4.5c-7.732 0-10.5 7.5-10.5 7.5s2.768 7.5 10.5 7.5 10.5-7.5 10.5-7.5-2.768-7.5-10.5-7.5zm0 12.5a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"/>
    <circle cx="12" cy="12" r="2.5" fill="#27bdb5" />
  </svg>
);
const MissionSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.485 2 2 6.485 2 12h2a8 8 0 1 1 8 8v2c5.515 0 10-4.485 10-10S17.515 2 12 2zm0 4a6 6 0 0 0-6 6h2a4 4 0 1 1 4 4v2a6 6 0 0 0 0-12zm0 4a2 2 0 0 0-2 2h2v2a2 2 0 0 0 0-4z"/>
  </svg>
);


  return (
    <div className={theme === "dark" ? "bg-[#121212] text-white" : "bg-gray-50 text-black"}>
      {/* Hero Section */}
      <section className="relative h-[545px] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={abouthero} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-black bg-opacity-30' : ''} z-10`}></div>
        <div className="relative z-20 w-full h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-4 leading-tight tracking-tight">
            <span className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>About</span> <span style={{ color: '#19e6f7' }}>Us</span>
          </h1>
          <p className="text-lg font-medium mb-4" style={{ color: '#19e6f7' }}>
            Empowering Innovation Through AI Excellence
          </p>
          <p className={`text-2xl md:text-3xl mb-6 font-medium max-w-xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-black'}`}>Learn about our journey, values, and the team driving innovation in AI and digital solutions.</p>
        </div>
      </section>

      {/* Our Growth Through Years Section - Hexagonal Layout */}
      <section className={theme === "dark" ? "py-20 px-4 bg-[#181818] relative overflow-x-hidden" : "py-20 px-4 bg-gray-100 relative overflow-x-hidden"}>
        <div className="w-full max-w-6xl mx-auto relative z-20">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Side - Information */}
            <div className="lg:w-1/2 w-full">
              <h2 className={`text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Our Growth Through Years</h2>
              <p className={`text-lg mb-6 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                <div className="text-justify">
                  From launching our first AI platform to becoming a global leader in artificial intelligence solutions, our journey has been marked by continuous innovation and growth.
                </div>
              </p>
              
              <p className={`text-base mb-8 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                <div className="text-justify">
                  We started with a simple mission: to democratize AI technology and make powerful artificial intelligence tools accessible to businesses of all sizes. Today, we're proud to serve thousands of organizations worldwide, helping them leverage the power of AI to drive innovation, efficiency, and growth.
                </div>
              </p>
              
              {/* Key Achievements */}
              <div className="mb-8">
                <h3 className={`text-2xl font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Key Achievements</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#27bdb5] rounded-full"></div>
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>50+ cutting-edge AI tools and solutions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#27bdb5] rounded-full"></div>
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>Serving 1000+ clients across 15+ countries</span>
                </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#27bdb5] rounded-full"></div>
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>Partnerships with Fortune 500 companies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#27bdb5] rounded-full"></div>
                    <span className={`${theme === 'dark' ? 'text-white' : 'text-black'}`}>99.9% platform uptime and reliability</span>
              </div>
                </div>
              </div>
              </div>
              
            {/* Right Side - Hexagonal Cards */}
            <div className="lg:w-1/2 w-full">
              <div className="flex flex-col items-center">
                {/* Top Row - 3 Hexagons */}
                <div className="flex justify-center items-center mb-8">
                  {growthYears.slice(0, 3).map((item, index) => (
                    <div key={index} className="mx-2">
                      <div className="hexagon text-white flex flex-col items-center justify-center cursor-pointer" style={{ background: 'linear-gradient(135deg, #0a2342, #1de9b6)' }}>
                        <div className="text-sm font-semibold mb-2 text-center">{item.title}</div>
                        <div className="flex items-center justify-center mb-2">
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                          <div className="w-6 h-px bg-white mx-2"></div>
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                        </div>
                        <div className="text-xl font-bold">{item.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Bottom Row - 3 Hexagons (offset) */}
                <div className="flex justify-center items-center">
                  {growthYears.slice(3, 6).map((item, index) => (
                    <div key={index + 3} className="mx-2">
                      <div className="hexagon text-white flex flex-col items-center justify-center cursor-pointer" style={{ background: 'linear-gradient(135deg, #0a2342, #1de9b6)' }}>
                        <div className="text-sm font-semibold mb-2 text-center">{item.title}</div>
                        <div className="flex items-center justify-center mb-2">
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                          <div className="w-6 h-px bg-white mx-2"></div>
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                        </div>
                        <div className="text-xl font-bold">{item.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission and Vision Statement Section */}
       <section
         className="py-20 px-4 w-full"
         style={{ background: 'linear-gradient(135deg, #0a2342 0%, #27bdb5 100%)' }}
       >
      <div className="max-w-7xl mx-auto flex flex-col items-center mb-12">
        <h2 className="text-5xl font-extrabold text-center mb-4 text-[#fff]">Our Mission and Vision Statement</h2>
        <p className={`text-lg text-center max-w-3xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-300'}`}>
          This section presents the mission and vision of our AI company, outlining our purpose, future goals, and expertise.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Vision Card */}
        <div className={`${theme === 'dark' ? 'bg-[#222]' : 'bg-white'} rounded-3xl shadow-lg flex flex-col items-center p-10 text-center`}>
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#27bdb5] mb-6">
            <VisionSVG />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-[#0a2342] dark:text-white">Vision</h3>
          <p className={`mb-2 text-justify ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            To be the world’s most trusted provider of AI-driven solutions, empowering organizations to innovate, grow, and achieve excellence through accessible and transformative technology.
          </p>
        </div>

        {/* Center Image */}
        <div className="flex items-center justify-center">
          <img src="/src/assets/ai.webp" alt="AI Teamwork" className="rounded-3xl shadow-lg object-cover w-full h-84 md:h-80" />
        </div>

        {/* Mission Card */}
        <div className={`${theme === 'dark' ? 'bg-[#222]' : 'bg-white'} rounded-3xl shadow-lg flex flex-col items-center p-10 text-center`}>
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#27bdb5] mb-6">
            <MissionSVG />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-[#0a2342] dark:text-white">Mission</h3>
          <p className={`mb-2 text-justify ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            To deliver reliable, cutting-edge, and user-friendly AI tools that help businesses of all sizes unlock new opportunities, drive efficiency, and stay ahead in a rapidly evolving digital world—while upholding the highest standards of quality, transparency, and integrity.
          </p>
        </div>
      </div>
    </section>

      {/* Our Values Section */}
      
      <section className={`w-full py-20 px-4 flex flex-col items-center justify-center ${theme === 'dark' ? 'bg-[#111211]' : 'bg-white'}`}>
              <div className="w-full max-w-6xl mx-auto">
                           {/* Top Row */}
                 <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-12">
                   {/* Left: Big Metric */}
                   <div className="flex flex-col items-center md:items-start">
                     <div className={`text-6xl md:text-7xl font-extrabold mb-2 typewriter-number ${theme === 'dark' ? 'text-white' : 'text-black'}`}>50+</div>
                     <div className="text-[#27bdb5] text-lg font-semibold typewriter-text">AI Solutions Delivered</div>
                   </div>
                               {/* Center: Description */}
                   <div className={`flex-1 text-justify text-base md:text-lg max-w-xl mx-auto md:mx-0 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Empowering businesses and developers with cutting-edge AI tools for automation, analytics, and innovation. Trusted by industry leaders to drive digital transformation and smarter workflows. Our platform supports seamless integration, robust security, and real-time insights for every industry. Experience the future of work with scalable, reliable, and user-friendly AI solutions tailored to your needs.</div>
                  {/* Right: Avatar & Name */}
                  <div className="flex flex-col items-center md:items-end">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" loading="lazy" alt="Alex Carter" className="w-24 h-24 rounded-full mb-2 border-4 border-[#27bdb5] object-cover" />
                    <div className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Alex Carter</div>
                    <div className="text-[#bfc1be] text-sm">Founder & Chief AI Officer</div>
                  </div>
                </div>
                <div className={`border-t w-full mb-10 ${theme === 'dark' ? 'border-[#204744]' : 'border-gray-300'}`} />
                {/* Bottom Row: Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
                  {/* Card 1 */}
                  <div className="rounded-xl shadow-lg flex flex-col items-center justify-center py-8 px-4 transition-transform duration-300 hover:-translate-y-2 group" style={{ background: 'linear-gradient(135deg, #181a19 60%, #27bdb5 100%)' }}>
                    <div className="text-[#27bdb5] text-3xl font-extrabold mb-2 relative">10K+
                      <span className="block h-1 w-24 mx-auto mt-2 rounded-full bg-[#27bdb5] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </div>
                    <div className="text-base font-medium text-white">Active Users</div>
                  </div>
                  {/* Card 2 */}
                  <div className="rounded-xl shadow-lg flex flex-col items-center justify-center py-8 px-4 transition-transform duration-300 hover:-translate-y-2 group" style={{ background: 'linear-gradient(135deg, #181a19 60%, #1de9b6 100%)' }}>
                    <div className="text-[#1de9b6] text-3xl font-extrabold mb-2 relative">250+
                      <span className="block h-1 w-24 mx-auto mt-2 rounded-full bg-[#1de9b6] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </div>
                    <div className="text-base font-medium text-white">Enterprise Clients</div>
                  </div>
                  {/* Card 3 */}
                  <div className="rounded-xl shadow-lg flex flex-col items-center justify-center py-8 px-4 transition-transform duration-300 hover:-translate-y-2 group" style={{ background: 'linear-gradient(135deg, #181a19 60%, #27bdb5 100%)' }}>
                    <div className="text-[#27bdb5] text-3xl font-extrabold mb-2">99.9%</div>
                    <span className="block h-1 w-16 mx-auto mb-2 rounded-full bg-[#27bdb5] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <div className="text-base font-medium text-white">Uptime Guarantee</div>
                  </div>
                  {/* Card 4 */}
                  <div className="rounded-xl shadow-lg flex flex-col items-center justify-center py-8 px-4 transition-transform duration-300 hover:-translate-y-2 group" style={{ background: 'linear-gradient(135deg, #181a19 60%, #1de9b6 100%)' }}>
                    <div className="text-[#1de9b6] text-3xl font-extrabold mb-2">50+</div>
                    <span className="block h-1 w-16 mx-auto mb-2 rounded-full bg-[#1de9b6] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <div className="text-base font-medium text-white">AI Integrations</div>
                  </div>
                </div>
              </div>
            </section>
      

      {/* What We Think Section */}
      <section className="py-20 px-4 w-full" style={{background: 'linear-gradient(90deg, #004F51 0%, #005F60 20%, #00797B 40%, #00989C 60%, #56BFC3 80%, #B2DFDF 100%)'}}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Left Side: Content */}
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0">
            <h2 className="text-4xl font-bold mb-4 text-white">Awards & Certificates</h2>
            <p className="text-lg text-white mb-8 max-w-xl text-justify">
              We are proud to be recognized for our commitment to excellence and innovation in AI. Our team and solutions have received numerous awards and certifications from leading industry organizations, reflecting our dedication to quality, security, and impact.
            </p>
            <ul className="space-y-6 text-white list-disc list-inside">
              <li className="text-justify">
                <span className="font-bold">AI Excellence Award 2024:</span> Honored for outstanding innovation in artificial intelligence solutions.
              </li>
              <li className="text-justify">
                <span className="font-bold">ISO 27001 Certification:</span> Recognized for maintaining the highest standards in information security management.
              </li>
              <li className="text-justify">
                <span className="font-bold">Top 10 AI Startups to Watch:</span> Featured by TechLeaders Magazine for rapid growth and industry impact.
              </li>
              <li className="text-justify">
                <span className="font-bold">Best AI Integration Platform:</span> Awarded for seamless and scalable AI integrations for enterprises.
              </li>
              <li className="text-justify">
                <span className="font-bold">Certified AI Solutions Provider:</span> Accredited by the Global AI Council for delivering trusted and effective AI products.
              </li>
            </ul>
          </div>
          {/* Right Side: Image */}
          <div className="lg:w-1/2 w-full flex items-center justify-center">
            <img src={awards} loading="lazy" alt="Awards and Certificates" className="w-full max-w-2xl h-[500px] rounded-2xl shadow-lg object-cover" />
          </div>
        </div>
      </section>

      {/* What Makes Us Unique Section */}
      <section className={`py-20 px-4 w-full ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <h2 className={`text-4xl font-bold mb-4 text-center ${theme === 'dark' ? 'text-white' : 'text-black'}`}>What Makes Us Unique</h2>
        <p className={`text-lg text-center mb-12 max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/90' : 'text-black'}`}>Discover the qualities that set us apart and drive our success in the AI industry.</p>
        <div className="overflow-x-auto flex gap-8 pb-4 scroll-smooth snap-x snap-mandatory unique-scrollbar">
          {/* Card 1 */}
          <div className="w-[320px] h-[200px] rounded-2xl shadow-lg border-4 border-[#1de9b6] flex flex-col items-center justify-center p-8 snap-center flex-shrink-0 unique-card-gradient" style={{boxShadow: '0 8px 32px rgba(0, 123, 255, 0.3)'}}>
            <div className="font-bold text-xl text-white mb-2">Proven Expertise</div>
            <div className="text-white text-center">Our team brings years of hands-on experience delivering impactful AI solutions across diverse industries.</div>
          </div>
          {/* Card 2 */}
          <div className="w-[320px] h-[200px] rounded-2xl shadow-lg border-4 border-[#56BFC3] flex flex-col items-center justify-center p-8 snap-center flex-shrink-0 unique-card-gradient" style={{boxShadow: '0 8px 32px rgba(0, 123, 255, 0.3)'}}>
            <div className="font-bold text-xl text-white mb-2">End-to-End Solutions</div>
            <div className="text-white text-center">We offer comprehensive services, from strategy and development to deployment and ongoing support.</div>
          </div>
          {/* Card 3 */}
          <div className="w-[320px] h-[200px] rounded-2xl shadow-lg border-4 border-[#00989C] flex flex-col items-center justify-center p-8 snap-center flex-shrink-0 unique-card-gradient" style={{boxShadow: '0 8px 32px rgba(0, 123, 255, 0.3)'}}>
            <div className="font-bold text-xl text-white mb-2">Client-Centric Focus</div>
            <div className="text-white text-center">We tailor every project to our clients’ unique needs, ensuring measurable value and satisfaction.</div>
          </div>
          {/* Card 4 */}
          <div className="w-[320px] h-[200px] rounded-2xl shadow-lg border-4 border-[#005F60] flex flex-col items-center justify-center p-8 snap-center flex-shrink-0 unique-card-gradient" style={{boxShadow: '0 8px 32px rgba(0, 123, 255, 0.3)'}}>
            <div className="font-bold text-xl text-white mb-2">Agile & Innovative</div>
            <div className="text-white text-center">We embrace change, rapidly adapting and innovating to keep our clients ahead of the curve.</div>
          </div>
          {/* Card 5 */}
          <div className="w-[320px] h-[200px] rounded-2xl shadow-lg border-4 border-[#004F51] flex flex-col items-center justify-center p-8 snap-center flex-shrink-0 unique-card-gradient" style={{boxShadow: '0 8px 32px rgba(0, 123, 255, 0.3)'}}>
            <div className="font-bold text-xl text-white mb-2">Trusted Partnerships</div>
            <div className="text-white text-center">We build long-term relationships based on transparency, reliability, and shared success.</div>
          </div>
        </div>
      </section>

      {/* Creative Hexagon CSS for What We Think */}
      <style jsx>{`
        .hexagon-creative {
          clip-path: polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%);
          border-radius: 32px;
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .motion-card-creative {
          transition: transform 0.3s cubic-bezier(.4,2,.3,.7), box-shadow 0.3s;
        }
        .motion-card-creative:hover {
          transform: scale(1.07) translateY(-10px) rotate(-2deg);
          box-shadow: 0 16px 40px 0 rgba(0,0,0,0.18);
        }
        .snap-x {
          scroll-snap-type: x mandatory;
        }
        .snap-center {
          scroll-snap-align: center;
        }
      `}</style>
    </div>
  );
};

export default AboutUs;