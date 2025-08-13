// Hero.jsx
import React from 'react';
import '../styles/Hero.scss';
import Spline from '@splinetool/react-spline';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero__content">
        <img
          src="/imgs/RABUSTA.svg"
          alt="Rabusta"
          className="hero__title-img"
        />
        <button className="hero__cta">{t('cta')}</button>
      </div>

      <div className="hero__bg">
        <Spline scene="https://prod.spline.design/uJZXmZzvfGvsz8f3/scene.splinecode" />
      </div>
    </section>
  );
}
