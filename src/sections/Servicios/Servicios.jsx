// src/sections/Servicios/Servicios.jsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  popUpIcon,
  testDriveIcon
} from '../../assets/images/icons';
import './Servicios.scss';

gsap.registerPlugin(ScrollTrigger);

const Servicios = () => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const servicesRef = useRef([]);

  const services = [
    {
      id: 'pop-ups',
      icon: popUpIcon,
      title: 'Pop Ups'
    },
    {
      id: 'test-drive',
      icon: testDriveIcon,
      title: 'Test Drive'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: 'top 85%',
          }
        }
      );

      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          }
        }
      );

      // Line animation
      gsap.fromTo('.servicios__line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.servicios__line',
            start: 'top 80%'
          }
        }
      );

      // Services animation
      gsap.fromTo(servicesRef.current,
        { 
          opacity: 0, 
          y: 50 
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.servicios__grid',
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="servicios servicios--home" id="servicios" ref={sectionRef}>
      <div className="container">
        <div className="servicios__header">
          <p className="servicios__subtitle" ref={subtitleRef}>
            Nos dedicamos a idear y ejecutar experiencias BTL en CC y eventos
          </p>
          <h2 className="servicios__title" ref={titleRef}>SERVICIOS</h2>
          <div className="servicios__line"></div>
        </div>

        <div className="servicios__grid servicios__grid--home">
          <div className="servicios__row servicios__row--home">
            {services.map((service, index) => (
              <div
                key={service.id}
                ref={el => servicesRef.current[index] = el}
                className="servicios__service servicios__service--home"
              >
                <div className="servicios__icon-wrapper">
                  <img 
                    src={service.icon} 
                    alt={service.title} 
                    className="servicios__icon"
                  />
                </div>
                <h3 className="servicios__service-title">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicios;