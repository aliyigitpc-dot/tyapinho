.about {
  padding: 110px 0 60px;
  background: var(--navy-900);
}

.about__grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 60px;
}

.about__lead .eyebrow {
  margin-bottom: 18px;
}

.about__lead .section-title {
  color: var(--white);
}

.about__body p {
  font-size: 1.05rem;
  line-height: 1.75;
  color: var(--ice-100);
  opacity: 0.85;
  max-width: 560px;
}

.about__body p + p {
  margin-top: 20px;
}

.about__credentials {
  list-style: none;
  margin-top: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px 28px;
}

.about__credentials li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.about__credential-dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--blue-400);
  box-shadow: 0 0 10px rgba(78, 138, 255, 0.6);
  flex-shrink: 0;
}

.about__credential-label {
  font-weight: 600;
  font-size: 0.96rem;
}

.about__credential-detail {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--blue-300);
  opacity: 0.85;
  margin-top: 3px;
}

.about__divider {
  margin-top: 90px;
}

@media (max-width: 900px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .about__credentials {
    grid-template-columns: 1fr;
  }
}
