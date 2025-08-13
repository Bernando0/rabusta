import React, { useState } from "react";
import "../styles/Header.scss";
import { useTranslation } from "react-i18next";

export default function Header({ theme = "dark" }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const logoSrc = theme === "dark"
    ? "/imgs/rabusta_logo_light.svg"
    : "/imgs/rabusta_logo.svg";

  const toggleLanguage = () => {
    const next = i18n.language === "ru" ? "en" : "ru";
    i18n.changeLanguage(next);
  };

  return (
    <header className={`header ${theme}`}>
      <div className="header__inner">
        <a className="header__logo" href="#top" aria-label="Rabusta">
          <img src={logoSrc} alt="Rabusta Logo" className="rabusta-logo" />
        </a>

        {/* desktop nav */}
        <nav className="header__nav">
          <a href="#projects">{t("projects")}</a>
          <a href="#services">{t("services")}</a>
          <a href="#about">{t("about")}</a>
          <a href="#contacts">{t("contacts")}</a>
        </nav>

        <div className="header__right">
          {/* показываем язык только на десктопе */}
          <button className="lang-switcher" onClick={toggleLanguage}>
            {t("lang")}
          </button>
          <div className="header__phone">
            <a href="tel:+77476341514">+7 747 634 15 14</a>
          </div>

          {/* burger for mobile */}
          <button
            className="burger"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <img src="/imgs/burger.svg" alt="" />
          </button>
        </div>
      </div>

      {/* overlay */}
      <div className={`overlay ${open ? "show" : ""}`} onClick={() => setOpen(false)} />

      {/* mobile dropdown (right, half screen) */}
      <aside id="mobile-menu" className={`menu-panel ${open ? "open" : ""}`}>
        <nav className="menu-list">
          <a href="#projects" onClick={() => setOpen(false)}>{t("projects")}</a>
          <a href="#services" onClick={() => setOpen(false)}>{t("services")}</a>
          <a href="#about" onClick={() => setOpen(false)}>{t("about")}</a>
          <a href="#contacts" onClick={() => setOpen(false)}>{t("contacts")}</a>

          <button className="menu-lang" onClick={toggleLanguage}>
            {t("lang")}
          </button>

          <a className="menu-phone" href="tel:+77476341514">+7 747 634 15 14</a>
        </nav>
      </aside>
    </header>
  );
}
