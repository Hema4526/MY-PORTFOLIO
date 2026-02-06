import start1 from './images/1.jpg'
import start2 from './images/2.JPG'
import start3 from './images/3.jpg'
import start4 from './images/4.jpg'
import start5 from './images/5.JPG'
import start6 from './images/6.jpg'
import start7 from './images/7.jpg'
import start8 from './images/8.jpg'
import start9 from './images/9.jpg'
import start10 from './images/10.JPG'
import start11 from './images/11.jpg'
import start12 from './images/12.jpg'
import start13 from './images/13.jpg'
import start14 from './images/14.jpg'
import start15 from './images/15.jpg'
import start16 from './images/16.jpg'

import React, { useState, useEffect, useRef } from 'react';

export default function Portfolio() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  
  // All your actual images
  const achievements = [
    { id: 1, title: 'Conference Group', image: start1 },
    { id: 2, title: 'Panel Discussion', image: start2 },
    { id: 3, title: 'Cultural Event', image: start3 },
    { id: 4, title: 'Book Dialogue', image: start4 },
    { id: 5, title: 'Singapore Consulate', image: start5 },
    { id: 6, title: 'Homecoming Event', image: start6 },
    { id: 7, title: 'US-India Summit', image: start7 },
    { id: 8, title: 'StartupTN Summit', image: start8 },
    { id: 9, title: 'Community Service', image: start9 },
    { id: 10, title: 'Trade Show', image: start10 },
    { id: 11, title: 'Youth Forum', image: start11 },
    { id: 12, title: 'Innovation Hub', image: start12 },
    { id: 13, title: 'Startup Singam', image: start13 },
    { id: 14, title: 'ISFIT Certificate', image: start14 },
    { id: 15, title: 'Internation Stage', image: start15 },
    { id: 16, title: 'Strategia Startup', image: start16 },
  ];

  const allAchievements = [...achievements, ...achievements, ...achievements];

  // Auto-scroll with pause functionality
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setScrollPosition(prev => {
        const newPos = prev + 1.2;
        if (newPos >= achievements.length * 420) return 0;
        return newPos;
      });
    }, 20);
    
    return () => clearInterval(interval);
  }, [isPaused, achievements.length]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'experiences', 'achievements', 'contact'];
      const scrollPos = window.scrollY + 100;
      
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      color: '#FFFFFF',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      
      {/* NAVIGATION BAR */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(0, 0, 0, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0, 245, 255, 0.2)',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: '900',
          background: 'linear-gradient(135deg, #00F5FF, #FF3366)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.05em'
        }}>
          HEMACHAANDRA
        </div>
        
        <div style={{
          display: 'flex',
          gap: '30px',
          alignItems: 'center'
        }}>
          {['Home', 'About', 'Education', 'Experiences', 'Achievements', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              style={{
                background: 'none',
                border: 'none',
                color: activeSection === item.toLowerCase() ? '#00F5FF' : '#FFFFFF',
                fontSize: '0.95rem',
                fontWeight: '600',
                cursor: 'pointer',
                padding: '8px 16px',
                borderRadius: '20px',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                backgroundColor: activeSection === item.toLowerCase() ? 'rgba(0, 245, 255, 0.1)' : 'transparent'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#00F5FF';
                e.target.style.backgroundColor = 'rgba(0, 245, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                if (activeSection !== item.toLowerCase()) {
                  e.target.style.color = '#FFFFFF';
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* HOME SECTION */}
      <section id="home" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: '80px',
        background: 'linear-gradient(135deg, rgba(255, 51, 102, 0.1) 0%, rgba(0, 0, 0, 1) 50%, rgba(0, 245, 255, 0.1) 100%)'
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: '1200px',
          padding: '40px'
        }}>
          <div style={{
            fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)',
            fontWeight: '600',
            color: '#00F5FF',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '30px'
          }}>
            Aspiring Bureaucrat • Tech Innovator
          </div>
          
          <h1 style={{
            fontSize: 'clamp(5rem, 15vw, 13rem)',
            fontWeight: '900',
            lineHeight: '0.9',
            margin: 0,
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #FFFFFF 20%, #FF3366 50%, #00F5FF 80%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em'
          }}>
            HEMA
          </h1>
          
          <h1 style={{
            fontSize: 'clamp(5rem, 15vw, 13rem)',
            fontWeight: '900',
            lineHeight: '0.9',
            margin: 0,
            background: 'linear-gradient(135deg, #00F5FF 20%, #FFD700 50%, #FFFFFF 80%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em',
            marginBottom: '190px'
          }}>
            CHAANDRA
          </h1>
          
          <div style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            fontWeight: '300',
            color: '#CCCCCC',
            marginTop: '20px',
            marginBottom: '60px'
          }}>
            Na S
          </div>

          {/* Scroll down indicator */}
          <div style={{
            marginTop: '80px',
            fontSize: '0.9rem',
            color: '#888',
            textTransform: 'uppercase',
            letterSpacing: '0.2em'
          }}>
            Scroll to explore ↓
          </div>
        </div>

        {/* SLIDESHOW AT BOTTOM OF HOME */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: 0,
          right: 0,
          padding: '60px 0 40px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.95) 70%, transparent)',
          overflow: 'hidden'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '-150px'
          }}>
            <h3 style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              fontWeight: '700',
              color: '#00F5FF',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}>
              Journey Highlights
            </h3>
          </div>

          <div style={{
            position: 'relative',
            height: '380px',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'flex',
              marginTop: '150px',
              transform: `translateX(-${scrollPosition}px)`,
              transition: isPaused ? 'none' : 'transform 0.05s linear'
            }}>
              {allAchievements.map((item, index) => {
                const isHovered = hoveredIndex === index;
                
                return (
                  <div
                    key={`${item.id}-${index}`}
                    onMouseEnter={() => {
                      setIsPaused(true);
                      setHoveredIndex(index);
                    }}
                    onMouseLeave={() => {
                      setIsPaused(false);
                      setHoveredIndex(null);
                    }}
                    style={{
                      flexShrink: 0,
                      width: '380px',
                      height: '240px',
                      borderRadius: '15px',
                      overflow: 'hidden',
                      position: 'relative',
                      transform: isHovered ? 'scale(1.4) translateY(-30px)' : 'scale(1)',
                      transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      border: isHovered ? '3px solid #00F5FF' : '2px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: isHovered 
                        ? '0 30px 80px rgba(0, 245, 255, 0.6), 0 0 60px rgba(255, 51, 102, 0.4)'
                        : '0 10px 30px rgba(0, 0, 0, 0.5)',
                      zIndex: isHovered ? 100 : 1,
                      cursor: 'pointer'
                    }}
                  >
                    <img 
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '40px',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.3s ease'
                    }}>
                      <h4 style={{
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        color: '#FFFFFF',
                        margin: 0
                      }}>
                        {item.title}
                      </h4>
                    </div>

                    {isHovered && (
                      <div style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: '#00F5FF',
                        boxShadow: '0 0 20px #00F5FF'
                      }}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px',
        background: '#0a0a0a'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: '900',
            marginBottom: '50px',
            background: 'linear-gradient(135deg, #FF3366, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            ABOUT ME
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '60px',
            alignItems: 'center'
          }}>
            <div>
              <p style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
                lineHeight: '1.8',
                color: '#E0E0E0',
                marginBottom: '25px'
              }}>
                <span style={{
                  fontSize: 'clamp(1.2rem, 2.3vw, 1.7rem)',
                  fontWeight: '600',
                  color: '#FFFFFF',
                  display: 'block',
                  marginBottom: '15px'
                }}>
                  Computer Science student passionate about public service
                </span>
                and aspiring to join the <span style={{ color: '#FF3366', fontWeight: '600' }}>Indian bureaucracy</span>. 
                With a background in student leadership and social initiatives, his focus lies in integrating 
                <span style={{ color: '#00F5FF', fontWeight: '600' }}> technology with development</span> to 
                address grassroots challenges and drive meaningful change through effective policy and 
                community engagement.
              </p>
              
              <p style={{
                fontSize: 'clamp(1rem, 1.8vw, 1.4rem)',
                lineHeight: '1.8',
                color: '#B0B0B0',
                fontStyle: 'italic'
              }}>
                His journey is shaped by real-world experiences, travel, and a strong desire to make 
                governance more <span style={{ color: '#FFD700', fontWeight: '600' }}>accessible and people-centric</span>.
              </p>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {[
                { icon: '🎯', title: 'Public Service', desc: 'Dedicated to nation-building' },
                { icon: '💡', title: 'Innovation', desc: 'Tech for grassroots challenges' },
                { icon: '🌱', title: 'Impact', desc: 'Policy & community engagement' }
              ].map((item, i) => (
                <div key={i} style={{
                  padding: '25px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px'
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{item.icon}</div>
                  <h4 style={{ fontSize: '1.2rem', color: '#00F5FF', marginBottom: '8px' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.95rem', color: '#AAA', margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px',
        background: '#000000'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: '900',
            marginBottom: '60px',
            background: 'linear-gradient(135deg, #00F5FF, #FFD700)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            EDUCATION
          </h2>

          <div style={{
            padding: '50px',
            background: 'rgba(0, 245, 255, 0.05)',
            border: '2px solid rgba(0, 245, 255, 0.3)',
            borderRadius: '25px',
          }}>
            <h3 style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: '700',
              color: '#00F5FF',
              marginBottom: '20px'
            }}>
              High School
            </h3>
            <p style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
              color: '#FFFFFF',
              marginBottom: '15px'
            }}>
              Chinmaya Vidyalaya
            </p>
            <p style={{
              fontSize: '1.1rem',
              color: '#AAA',
              lineHeight: '1.8'
            }}>
              Graduated high school with specialisation in Physics, Chemistry, Mathematics & Computer Science
              Served as the School Pupil Leader, Representing over 3000+ Students, and the prestigious institution 
            </p>
          </div>

          <div style={{
            padding: '50px',
            background: 'rgba(0, 245, 255, 0.05)',
            border: '2px solid rgba(0, 245, 255, 0.3)',
            borderRadius: '25px',
            marginTop: '20px'
          }}>
            <h3 style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: '700',
              color: '#00F5FF',
              marginBottom: '20px'
            }}>
              B.E Computer Science
            </h3>
            <p style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
              color: '#FFFFFF',
              marginBottom: '15px'
            }}>
              Easwari Engineering College
            </p>
            <p style={{
              fontSize: '1.1rem',
              color: '#AAA',
              lineHeight: '1.8'
            }}>
              Pursuing undergraduate degree in Computer Science with focus on software development, 
              algorithms, and emerging technologies. Active involvement in student leadership and 
              community initiatives.
            </p>
          </div>

        </div>
      </section>

      {/* EXPERIENCES SECTION */}
      <section id="experiences" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px',
        background: '#0a0a0a'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%'
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: '900',
            marginBottom: '60px',
            background: 'linear-gradient(135deg, #FF3366, #FFD700)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            EXPERIENCES
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '30px'
          }}>
            {[
              { title: 'Student Leadership', desc: 'Led various student initiatives and community programs', icon: '👥' },
              { title: 'Tech Projects', desc: 'Developed solutions addressing real-world problems', icon: '💻' },
              { title: 'International Exposure', desc: 'Participated in global forums and conferences', icon: '🌍' },
              { title: 'Community Service', desc: 'Engaged in social impact initiatives', icon: '🤝' }
            ].map((exp, i) => (
              <div key={i} style={{
                padding: '35px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '20px',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{exp.icon}</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#00F5FF',
                  marginBottom: '12px'
                }}>
                  {exp.title}
                </h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#AAA',
                  lineHeight: '1.6'
                }}>
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px',
        background: '#000000'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: '900',
            marginBottom: '40px',
            background: 'linear-gradient(135deg, #FFFFFF, #FF3366, #00F5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            ACHIEVEMENTS
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#888',
            marginBottom: '60px'
          }}>
            Hover over any image in the slideshow above to pause and view details
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '25px'
          }}>
            {[
              'International Conferences',
              'Student Leadership Awards',
              'Community Impact Programs',
              'Tech Innovation Events',
              'Cultural Exchange Programs',
              'Startup Ecosystem Participation'
            ].map((achievement, i) => (
              <div key={i} style={{
                padding: '30px',
                background: 'rgba(0, 245, 255, 0.05)',
                border: '1px solid rgba(0, 245, 255, 0.2)',
                borderRadius: '15px'
              }}>
                <div style={{
                  fontSize: '2rem',
                  marginBottom: '15px'
                }}>
                  🏆
                </div>
                <p style={{
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: '#FFFFFF'
                }}>
                  {achievement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px',
        background: '#0a0a0a'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: '900',
            marginBottom: '40px',
            background: 'linear-gradient(135deg, #00F5FF, #FF3366)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            GET IN TOUCH
          </h2>

          <p style={{
            fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
            color: '#CCCCCC',
            marginBottom: '50px',
            maxWidth: '700px',
            margin: '0 auto 50px'
          }}>
            Interested in collaboration, discussing public policy, or technology for social impact? 
            Let's connect!
          </p>

          <div style={{
            display: 'flex',
            gap: '30px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {[
  { 
    label: 'Email', 
    icon: '📧', 
    link: 'mailto:hemachaandra4526@yahoo.com' 
  },
  { 
    label: 'LinkedIn', 
    icon: '💼', 
    link: 'https://www.linkedin.com/in/hemachandra-na-s/' 
  },
  {
    label: 'Contact: +91 9789034548',
    icon: '📞',
  }
].map((contact, i) => (
  <a
    key={i}
    href={contact.link}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      padding: '20px 40px',
      background: 'rgba(0, 245, 255, 0.1)',
      border: '2px solid rgba(0, 245, 255, 0.3)',
      borderRadius: '50px',
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#00F5FF',
      textDecoration: 'none',
      transition: 'all 0.3s ease'
    }}
  >
    {contact.icon} {contact.label}
  </a>
))}

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '60px 40px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: '#000000'
      }}>
        <p style={{
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          fontWeight: '700',
          marginBottom: '15px',
          background: 'linear-gradient(135deg, #FFFFFF, #00F5FF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          HEMACHAANDRA NA S
        </p>
        <p style={{
          color: '#666',
          fontSize: '0.9rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase'
        }}>
          © 2026 — Bridging Technology & Governance
        </p>
      </footer>
    </div>
  );
}
