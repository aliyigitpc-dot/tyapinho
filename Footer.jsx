import heroImg from '../assets/hero.jpg';
import PulseLine from './PulseLine';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            İstanbul · Master Trainer · Sağlık &amp; Vücut Uzmanı
          </p>
          <h1 className="hero__title">
            Vücudunu
            <br />
            <span className="hero__title-accent">bilime göre</span>
            <br />
            inşa et.
          </h1>
          <p className="hero__desc">
            Profesyonel sporculuk geçmişimi sağlık ve performans bilimiyle
            birleştiriyorum. İstanbul'da bire bir antrenmanlarla; kişiye özel
            beslenme, kuvvet ve vücut geliştirme programları hazırlıyorum.
          </p>

          <div className="hero__actions">
            <a href="#iletisim" className="btn btn--primary">
              Ücretsiz Ön Görüşme Ayarla
            </a>
            <a href="#hizmetler" className="btn btn--ghost">
              Hizmetleri Gör
            </a>
          </div>

          <div className="hero__pulse">
            <PulseLine variant="hero" />
          </div>

          <dl className="hero__stats">
            <div className="hero__stat">
              <dt>12+</dt>
              <dd>Yıllık Deneyim</dd>
            </div>
            <div className="hero__stat">
              <dt>400+</dt>
              <dd>Danışan Dönüşümü</dd>
            </div>
            <div className="hero__stat">
              <dt>%100</dt>
              <dd>Kişiye Özel Program</dd>
            </div>
          </dl>
        </div>

        <div className="hero__media">
          <div className="hero__media-frame">
            <img
              src={heroImg}
              alt="Timuçin Yap, İstanbul'da bir spor salonunda antrenman yaparken"
              className="hero__img"
            />
            <div className="hero__badge">
              <span className="hero__badge-dot" />
              Aktif Danışan Alıyor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
