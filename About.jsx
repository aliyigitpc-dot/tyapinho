import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="iletisim" className="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <p className="eyebrow">İletişim</p>
            <h2 className="section-title">
              Hedefine
              <br />
              bugün başla.
            </h2>
            <p className="contact__desc">
              Ücretsiz ön görüşmede hedeflerini konuşup sana en uygun programı
              birlikte belirleyelim.
            </p>

            <div className="contact__details">
              <div>
                <p className="contact__detail-label">Konum</p>
                <p className="contact__detail-value">İstanbul, Türkiye</p>
              </div>
              <div>
                <p className="contact__detail-label">E-posta</p>
                <p className="contact__detail-value">iletisim@timucinyap.com</p>
              </div>
              <div>
                <p className="contact__detail-label">Sosyal</p>
                <p className="contact__detail-value">@timucinyap</p>
              </div>
            </div>
          </div>

          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <p className="contact__success-title">Mesajın iletildi.</p>
                <p className="contact__success-desc">
                  En kısa sürede sana geri dönüş yapacağım.
                </p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <label>
                  Ad Soyad
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Adın Soyadın"
                  />
                </label>
                <label>
                  Telefon
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="05xx xxx xx xx"
                  />
                </label>
                <label>
                  Hedefin
                  <textarea
                    name="message"
                    rows="4"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Kısaca hedefini anlat..."
                  />
                </label>
                <button type="submit" className="btn btn--primary contact__submit">
                  Ön Görüşme Talep Et
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
