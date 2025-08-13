// src/sections/Colaboraciones/Colaboraciones.jsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { logosColaboracionesHome } from '../../assets/images/logo';
import './Colaboraciones.scss';

gsap.registerPlugin(ScrollTrigger);

const Colaboraciones = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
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
      gsap.fromTo('.colaboraciones__line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.colaboraciones__line',
            start: 'top 80%'
          }
        }
      );

      // Image animation
      gsap.fromTo(imageRef.current,
        { 
          opacity: 0, 
          scale: 0.9,
          y: 50 
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="colaboraciones colaboraciones--home" id="colaboraciones" ref={sectionRef}>
      <div className="container">
        <div className="colaboraciones__header">
          <h2 className="colaboraciones__title" ref={titleRef}>COLABORACIONES</h2>
          <div className="colaboraciones__line"></div>
        </div>

        <div className="colaboraciones__content">
          <div className="colaboraciones__image-wrapper" ref={imageRef}>
            <img 
              src={logosColaboracionesHome} 
              alt="Colaboraciones HOME - F1, Kylie Cosmetics, Nissan, Volvo"
              className="colaboraciones__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Colaboraciones;