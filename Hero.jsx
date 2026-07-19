.footer {
  padding: 32px 0;
  border-top: 1px solid var(--line);
  background: var(--navy-950);
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.footer__brand {
  font-family: var(--font-display);
  font-size: 1.1rem;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.footer__note {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ice-100);
  opacity: 0.6;
}

.footer__top {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--blue-300);
  transition: opacity 0.2s ease;
}

.footer__top:hover {
  opacity: 0.7;
}
