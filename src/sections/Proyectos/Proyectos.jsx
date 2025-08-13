// src/sections/Proyectos/Proyectos.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectModal from '../../components/ProjectModal';
import {
  f1LogoBlanco,
  kylieLogoBlanco,
  nissanLogoBlanco,
  volvoLogoBlanco
} from '../../assets/images/logo';
import {
  f1PortadaHome,
  kyliePortadaHome,
  nissanPortadaHome,
  volvoPortadaHome
} from '../../assets/images/projects';
import './Proyectos.scss';

gsap.registerPlugin(ScrollTrigger);

const Proyectos = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const carouselRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const projects = [
    {
      id: 'f1',
      name: 'Formula 1',
      logo: f1LogoBlanco,
      image: f1PortadaHome,
      galleryImages: [f1PortadaHome], // Agregamos la imagen al array
      description: 'Experiencias inmersivas de Formula 1 con simuladores de carreras, activaciones de marca y pop-ups temáticos en centros comerciales y eventos.',
      brandColor: '#FF1E00'
    },
    {
      id: 'kylie',
      name: 'Kylie Cosmetics',
      logo: kylieLogoBlanco,
      image: kyliePortadaHome,
      galleryImages: [kyliePortadaHome], // Agregamos la imagen al array
      description: 'Pop-ups exclusivos y stands interactivos para Kylie Cosmetics, creando experiencias de belleza únicas y personalizadas.',
      brandColor: '#FFB3BA'
    },
    {
      id: 'nissan',
      name: 'Nissan',
      logo: nissanLogoBlanco,
      image: nissanPortadaHome,
      galleryImages: [nissanPortadaHome], // Agregamos la imagen al array
      description: 'Test drives experienciales y stands innovadores para Nissan, conectando con los clientes a través de la tecnología y la emoción de conducir.',
      brandColor: '#C3002F'
    },
    {
      id: 'volvo',
      name: 'Volvo',
      logo: volvoLogoBlanco,
      image: volvoPortadaHome,
      galleryImages: [volvoPortadaHome], // Agregamos la imagen al array
      description: 'Espacios premium y test drives exclusivos para Volvo, comunicando seguridad, sustentabilidad y diseño escandinavo.',
      brandColor: '#003057'
    }
  ];

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          }
        }
      );

      // Line animation
      gsap.fromTo('.proyectos__line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.proyectos__line',
            start: 'top 80%'
          }
        }
      );

      // Carousel animation
      gsap.fromTo('.proyectos__carousel',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.5,
          scrollTrigger: {
            trigger: '.proyectos__carousel',
            start: 'top 80%'
          }
        }
      );

      // Brand items animation for desktop
      if (!isMobile) {
        gsap.fromTo('.proyectos__brand',
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.8,
            scrollTrigger: {
              trigger: '.proyectos__brands',
              start: 'top 80%'
            }
          }
        );
      } else {
        // Mobile stories animation
        gsap.fromTo('.proyectos__story',
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.proyectos__stories',
              start: 'top 80%'
            }
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section className="proyectos" id="proyectos" ref={sectionRef}>
      <div className="container">
        <div className="proyectos__header">
          <h2 className="proyectos__title" ref={titleRef}>PROYECTOS</h2>
          <div className="proyectos__line"></div>
        </div>

        <div className="proyectos__carousel" ref={carouselRef}>
          {!isMobile ? (
            // Desktop - Horizontal Carousel
            <div className="proyectos__brands">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="proyectos__brand"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="proyectos__brand-container">
                    <div 
                      className="proyectos__brand-bg" 
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                    <div className="proyectos__brand-overlay" />
                    <div className="proyectos__brand-content">
                      <img 
                        src={project.logo} 
                        alt={project.name}
                        className="proyectos__brand-logo"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Mobile - Instagram Stories
            <div className="proyectos__stories">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="proyectos__story"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="proyectos__story-ring">
                    <div className="proyectos__story-image">
                      <img src={project.image} alt={project.name} />
                    </div>
                  </div>
                  <p className="proyectos__story-name">{project.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          isSimple={true}
        />
      )}
    </section>
  );
};

export default Proyectos;