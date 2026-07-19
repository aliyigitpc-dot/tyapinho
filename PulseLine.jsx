.testimonials {
  padding: 110px 0;
  background: var(--navy-900);
}

.testimonials__title {
  margin-top: 18px;
  margin-bottom: 56px;
  max-width: 600px;
}

.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.testimonial-card {
  background: var(--navy-800);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 34px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 240px;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.testimonial-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-4px);
}

.testimonial-card blockquote {
  font-size: 1.02rem;
  line-height: 1.6;
  color: var(--ice-100);
}

.testimonial-card figcaption {
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.testimonial-card__name {
  font-weight: 700;
  font-size: 0.95rem;
}

.testimonial-card__role {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--blue-300);
  margin-top: 4px;
  opacity: 0.85;
}

@media (max-width: 900px) {
  .testimonials__grid {
    grid-template-columns: 1fr;
  }
}
