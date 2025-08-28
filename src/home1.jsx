import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import homeHero from './assets/homehero2.png';
import homeHeroVideo from './assets/homepagehero.mp4';
import ctaHome from './assets/robot.jpg';
import { useScrollToTop } from './hooks/useScrollToTop';
import { useTheme } from './context/ThemeContext';
import robot from './assets/robot.png';
import img1 from './assets/1.jpeg';
import img2 from './assets/2.jpeg';
import img3 from './assets/3.jpeg';
import img4 from './assets/4.webp';
import img5 from './assets/5.jpeg';
import img6 from './assets/6.png';
import img7 from './assets/7.webp';
import img8 from './assets/8.webp';
import img9 from './assets/9.webp';
import img10 from './assets/10.jpg';

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  // Array of imported images
 const logos = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9, img10,
];
  
  // Scroll to top when component mounts
  useScrollToTop();
  
  // Additional scroll to top effect
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Function to handle navigation with scroll to top
  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };
  
  const testimonials = [
    {
      id: 1,
      name: "Aarav",
      image: "https://randomuser.me/api/portraits/men/31.jpg",
      stars: "★★★★★",
      text: "Joining this platform was the best decision for my business. The expert AI tools and personalized support helped me automate workflows!",
      handle: "@aarav.brown"
    },
    {
      id: 2,
      name: "Hindley Ernshaw",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      stars: "★★★★★",
      text: "The AI-powered chatbots and workflow tools are a game changer. Highly recommend for any business looking to scale with AI.",
      handle: "@hindley.es"
    },
    {
      id: 3,
      name: "Victoria Weirro",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      stars: "★★★★★",
      text: "The AI analytics dashboard gave me insights I never had before. The support team is unmatched!",
      handle: "Femmetrain Oslo Co."
    },
    {
      id: 4,
      name: "Lina Gomez",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      stars: "★★★★★",
      text: "The transformation programs are amazing! I gained confidence and strength with this amazing platform.",
      handle: "Member"
    },
    {
      id: 5,
      name: "Basil Nishved",
      image: "https://randomuser.me/api/portraits/men/33.jpg",
      stars: "★★★★★",
      text: "The AI tools and expert advice keep me on track. I have never felt more supported in my business journey!",
      handle: "Co-Founder Grandcoz"
    },
    {
      id: 6,
      name: "Samuel Lee",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      stars: "★★★★★",
      text: "Exceptional platform! The range of AI tools available has helped our team innovate faster and deliver better results.",
      handle: "@samuel.lee"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000); // 5 seconds
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    // Pause auto-play when user manually navigates
    setIsAutoPlaying(false);
    // Resume auto-play after 3 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 3000);
  };

  const { theme } = useTheme();

  return (
    <>
      <section className={`w-full h-screen flex items-center px-4 pt-16 md:pt-20 overflow-hidden relative ${theme === 'dark' ? '' : 'bg-gray-100'}`}>
        {/* Background Video */}
        <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
            muted 
          loop
            className="w-full h-full object-cover"
            style={{ filter: theme === 'dark' ? 'brightness(0.6)' : 'brightness(0.9)' }}
        >
            <source src={homeHeroVideo} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        </div>
        {/* Left: Text Content */}
        <div className="flex-1 flex flex-col justify-start items-center z-10 max-w-full w-full mx-auto pl-8 md:pl-0 pt-8 mt-0">
          <div className="mb-4">
            <span className="text-[#27bdb5] bg-[#27bdb514] rounded-full px-4 py-1 text-base font-medium tracking-wide ">
              Discover AI Tools
            </span>
          </div>
          <h1 className="font-extrabold mb-6 text-center text-white text-4xl sm:text-5xl md:text-6xl lg:text-6xl leading-tight max-w-6xl">
            The Ultimate Platform for<br />
            <span className="text-[#27bdb5]">AI</span> Tools & Automation
          </h1>
          <p className="mb-8 text-center text-white text-lg max-w-lg">
            Explore, compare, and leverage the best AI tools for productivity, automation, content creation, analytics, and more all in one place.
          </p>
          <div className="flex justify-center mb-8 mt-4 w-full">
            <button 
              onClick={() => handleNavigation('/services')}
              className="bg-gradient-to-r from-[#27bdb5] to-[#12716c] text-white font-bold rounded-full px-10 py-3 text-lg shadow-lg"
            >
              Explore Now
            </button>
          </div>
        </div>
      </section>

     <section
  className={`w-full py-16 px-4 flex flex-col md:flex-row items-stretch justify-center gap-8 mx-auto ${
    theme === 'dark' ? 'bg-[#111211]' : 'bg-white'
  }`}
>
  {/* Left: Image */}
  <div className="flex-1 max-w-lg pl-4 md:pl-8 flex items-stretch">
    <img
      src={robot}
      alt="AI Robot"
      className="w-full h-full object-cover rounded-lg shadow-lg"
    />
  </div>

  {/* Right: Text Content */}
  <div className="flex-1 max-w-xl pr-4 md:pr-8 flex flex-col justify-center">
    <div className="text-[#27bdb5] text-sm font-semibold mb-2 tracking-wider">
      WHO WE ARE
    </div>
    <h2
      className={`text-3xl md:text-4xl font-extrabold mb-4 ${
        theme === 'dark' ? 'text-white' : 'text-black'
      }`}
    >
      Empowering the Future with <span className="text-[#1de9b6]">AI Innovation</span>
    </h2>
    <p
      className={`${
        theme === 'dark' ? 'text-white' : 'text-black'
      } text-base md:text-lg mb-6 text-justify`}
    >
      At the heart of our mission is the belief that artificial intelligence should be
      understandable, accessible, and impactful. We specialize in bridging the gap between
      cutting-edge AI technologies and real-world applications — helping individuals and
      businesses thrive in the era of automation, data, and smart decision-making.
    </p>
    <p
      className={`${
        theme === 'dark' ? 'text-white' : 'text-black'
      } text-base md:text-lg mb-6 text-justify`}
    >
      From startups to enterprises, we guide our partners in discovering the right AI solutions,
      integrating them seamlessly, and unlocking their full potential. We are not just a platform —
      we are your strategic partner in navigating the AI revolution with confidence and clarity.
    </p>
    <button
      onClick={() => handleNavigation('/about-us')}
      className="bg-[#27bdb5] hover:bg-[#12716c] text-white font-bold rounded-full px-6 py-2 text-base shadow transition-colors border-none outline-none mt-auto"
    >
      Learn More About Us
    </button>
  </div>
</section>

<section
  className="w-full py-20 px-4 transition-colors duration-300"
  style={{
    background: theme === 'dark' ? 'linear-gradient(135deg, #0a2342 0%, #27bdb5 100%)#111211' : 'linear-gradient(135deg, #0a2342 0%, #27bdb5 100%)',
  }}
>
  <div className="max-w-6xl mx-auto">
    <h2
      className={`text-3xl md:text-4xl font-extrabold text-center mb-12 ${
        theme === 'dark' ? 'text-white' : 'text-[#fff]'
      }`}
    >
      OUR SERVICE
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        // Circle colors based on index (adjust as you want)
        const circleBgColors = [
          '#212121', // dark navy blue
          '#212121',
          '#212121',
          '#212121', // turquoise
          '#212121', // light blue
          '#212121', // dark gray
        ];
        const circleTextColors = [
          '#fff',
          '#fff',
          '#fff',
          '#fff',
          '#fff',
          '#fff',
        ];

        return (
          <div key={i} className="flex items-start">
            {/* Circle */}
            <div
              className="flex items-center justify-center rounded-full mr-4"
              style={{
                backgroundColor: circleBgColors[i],
                color: circleTextColors[i],
                width: '56px',
                height: '56px',
                fontWeight: '700',
                fontSize: '1.25rem', // text-xl
                minWidth: '56px', // ensures consistent width
                minHeight: '56px', // ensures consistent height
                lineHeight: '56px', // center the text vertically
                textAlign: 'center',
                userSelect: 'none',
              }}
            >
              {i < 9 ? `0${i + 1}` : i + 1}
            </div>

            {/* Text */}
            <div>
              <div
                className={`text-lg font-bold mb-1 ${
                  theme === 'dark' ? 'text-white' : 'text-[#fff]'
                }`}
              >
                {[
                  'AI Chatbots & Assistants',
                  'Workflow Automation',
                  'Data Analysis & Forecasting',
                  'Creative Content Generation',
                  'Computer Vision Solutions',
                  'Custom AI Integrations',
                ][i]}
              </div>
              <p
                className={`text-sm ${
                  theme === 'dark' ? 'text-[#b2dfdb]' : 'text-[#b2dfdb]'
                }`}
              >
                {[
                  'Automate customer support and engagement with intelligent chatbots and virtual assistants.',
                  'Streamline repetitive tasks and processes to save time and reduce errors.',
                  'Leverage AI to analyze data, generate insights, and predict future trends for smarter decisions.',
                  'Generate high-quality content, images, and designs with the power of creative AI tools.',
                  'Leverage AI-powered image and video analysis for automation, security, and advanced visual insights.',
                  'Tailored AI deployments built around your specific workflows, data, and business needs.',
                ][i]}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</section>



     <section
      className="w-full py-16 px-4 transition-colors duration-300"
      style={{
        background:
          theme === 'dark'
            ? '#111211'
            : '#fff',
      }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2
          className={`text-3xl md:text-4xl font-extrabold mb-2 ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}
        >
          Trusted Partners
        </h2>
        <p
          className={`mb-8 text-lg ${
            theme === 'dark' ? 'text-gray-300' : 'text-[#000]'
          }`}
        >
          We proudly collaborate with industry leaders to bring you the best.
        </p>

        {/* Scrolling container */}
        <div className="overflow-hidden relative">
          <div
            className="flex space-x-8 animate-marquee"
            style={{ width: 'max-content' }}
          >
            {/* Repeat logos twice for seamless scrolling */}
            {[...logos, ...logos].map((logo, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 bg-white rounded-lg shadow-md p-4 flex items-center justify-center"
                style={{ width: 140, height: 80 }}
              >
                <img
                  src={logo}
                  alt={`Partner ${idx + 1}`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind CSS custom animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>



      <section className="w-full py-20 px-4" style={{ background: 'linear-gradient(135deg, #0a2342 0%, #27bdb5 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-white">What Our Users Say</h2>
          {/* Carousel Container with 3-card scrolling effect */}
          <div className="relative">
            <div className="flex justify-center items-center gap-8 px-16 mb-8 overflow-hidden" style={{ minHeight: '340px' }}>
              <div className="flex gap-8 transition-all duration-700 ease-in-out" style={{ transform: 'translateX(0)' }}>
                {(() => {
                  const leftIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
                  const rightIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
                  const visible = [leftIndex, currentIndex, rightIndex];
                  return visible.map((idx, i) => (
                    <div
                      key={testimonials[idx].id}
                      className={`w-96 rounded-xl shadow-lg p-8 text-center transition-all duration-500 ease-in-out flex-shrink-0 ${
                        i === 1
                          ? `${theme === 'dark' ? 'bg-[#111211] scale-110 opacity-100 z-10 shadow-2xl shadow-[#27bdb5]' : 'bg-white scale-110 opacity-100 z-10 shadow-2xl shadow-[#27bdb5]'}`
                          : `${theme === 'dark' ? 'bg-[#111211] scale-90 opacity-60 z-0 blur-sm' : 'bg-white scale-90 opacity-60 z-0 blur-sm'}`
                      }`}
                      style={{
                        transform: i === 1 ? 'translateY(0)' : 'translateY(10px)',
                        filter: i === 1 ? 'none' : 'blur(2px)'
                      }}
                    >
                      <img
                        src={testimonials[idx].image}
                        alt={testimonials[idx].name}
                        loading="lazy"
                        className="w-16 h-16 rounded-full border-4 border-[#27bdb5] object-cover mx-auto mb-4 transition-all duration-300"
                      />
                      <div className={`font-bold text-lg mb-2 transition-all duration-300 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{testimonials[idx].name}</div>
                      <div className="flex justify-center mb-3">
                        <span className="text-[#27bdb5] text-xl transition-all duration-300">{testimonials[idx].stars}</span>
                      </div>
                      <div className={`text-sm mb-3 transition-all duration-300 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>"{testimonials[idx].text}"</div>
                      <div className="text-[#27bdb5] text-xs transition-all duration-300">{testimonials[idx].handle}</div>
                    </div>
                  ));
                })()}
              </div>
                </div>
            {/* Number Navigation */}
            <div className="flex justify-center gap-3 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    currentIndex === index
                      ? 'bg-gradient-to-r from-[#27bdb5] to-[#1de9b6] text-white shadow-lg'
                      : theme === 'dark'
                        ? 'bg-gradient-to-r from-black to-[#0a2342] text-[#27bdb5] hover:bg-[#27bdb5] hover:text-white'
                        : 'bg-gradient-to-r from-gray-200 to-[#b2dfdb] text-[#27bdb5] hover:bg-[#27bdb5] hover:text-white'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section
  className={`w-full px-4 py-20 md:py-28 transition-colors duration-300 ${
    theme === 'dark' ? 'bg-[#111211]' : 'bg-white'
  }`}
>
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    
    {/* Left Content */}
    <div>
      <h2
        className={`text-4xl md:text-5xl font-extrabold mb-6 leading-tight ${
          theme === 'dark' ? 'text-white' : 'text-black'
        }`}
      >
        Empower Your Workflow <br /> with Intelligent AI
      </h2>

      <p
        className={`text-lg leading-relaxed mb-10 text-justify ${
          theme === 'dark' ? 'text-[#bfc1be]' : 'text-[#333]'
        }`}
      >
        From automation to analytics, explore AI tools designed to revolutionize how you work.
        Discover curated solutions tailored for creators, teams, and enterprises—built to adapt,
        learn, and scale with your needs. Enhance productivity, optimize decisions, and stay ahead
        with smart technology that evolves with you.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => handleNavigation('/services')}
          className="bg-[#27bdb5] hover:bg-[#12716c] text-white font-bold rounded-lg px-8 py-3 text-base shadow transition-colors"
        >
          Explore Tools
        </button>
        <button
          onClick={() => handleNavigation('/about-us')}
          className="bg-transparent border border-[#27bdb5] text-[#27bdb5] hover:bg-[#27bdb5] hover:text-white font-bold rounded-lg px-8 py-3 text-base shadow transition-colors"
        >
          Learn More &rarr;
        </button>
      </div>
    </div>

    {/* Right Image */}
    <div className="w-full h-full">
      <div className="w-full h-full rounded-lg overflow-hidden">
        <img
          loading="lazy"
          src={ctaHome}
          alt="AI Workflow"
          className="w-full h-full object-cover rounded-lg"
          style={{ filter: 'brightness(1.2)' }}
        />
      </div>
    </div>
  </div>
</section>

          
    </>
  );
} 