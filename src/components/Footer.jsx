import React from 'react';
import '../styles/Footer.scss';
import { useTranslation } from 'react-i18next';

export default function FooterSection() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="left">
          <p className="label">{t("footer.contactLabel")}</p>
        </div>
        <div className="right">
          <h2>
            {t("footer.title.line1")} <br />
            {t("footer.title.line2")}
          </h2>
          <p className="sub">
            {t("footer.subtitle.line1")} <br />
            {t("footer.subtitle.line2")}
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-left">
          <div className="contacts-grid">
            <div className="contact-block">
              <p className="label">{t("footer.phone")}</p>
              <p className="value">+7 747 634 15 14</p>
            </div>
            <div className="contact-block">
              <p className="label">{t("footer.whatsapp")}</p>
              <p className="value">+7 747 634 15 14</p>
            </div>
            <div className="contact-block">
              <p className="label">Telegram</p>
              <p className="value">@rabusta_team</p>
            </div>
            <div className="contact-block">
              <p className="label">Email</p>
              <p className="value">hello@rabusta.com</p>
            </div>
          </div>
          <div className="logo">
            <img src="/imgs/logo-full.svg" alt="Rabusta" />
          </div>
        </div>

        <form className="footer-form">
  <div className="form-group">
    <label htmlFor="name">{t("footer.form.nameLabel")}</label>
    <input type="text" id="name" placeholder={t("footer.form.namePlaceholder")} />
  </div>
  <div className="form-group">
    <label htmlFor="contact">{t("footer.form.contactLabel")}</label>
    <input type="text" id="contact" placeholder={t("footer.form.contactPlaceholder")} />
  </div>
  <div className="form-group full">
    <label htmlFor="comment">{t("footer.form.commentLabel")}</label>
    <textarea  type="text" id="comment" placeholder={t("footer.form.commentPlaceholder")} />
  </div>
 <div className="footer-form-footer">
  <button type="submit">
    {t("footer.form.submit")} <span className="arrow">→</span>
  </button>
  <p className="form-note">
    {t("footer.form.note")}
  </p>
</div>

</form>

      </div>
    </footer>
  );
}
