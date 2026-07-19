.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 22px 0;
  transition: background 0.3s ease, padding 0.3s ease, border-color 0.3s ease;
  border-bottom: 1px solid transparent;
}

.navbar--scrolled {
  background: rgba(5, 11, 22, 0.86);
  backdrop-filter: blur(14px);
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.navbar__brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.navbar__brand-mark {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1.5px solid var(--blue-300);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}

.navbar__brand-name {
  font-family: var(--font-display);
  font-size: 1.3rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.navbar__links {
  display: flex;
  gap: 34px;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--ice-100);
}

.navbar__links a {
  position: relative;
  padding-bottom: 4px;
  transition: color 0.2s ease;
}

.navbar__links a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 1.5px;
  background: var(--blue-300);
  transition: width 0.25s ease;
}

.navbar__links a:hover {
  color: var(--white);
}

.navbar__links a:hover::after {
  width: 100%;
}

.navbar__cta {
  font-size: 0.85rem;
  font-weight: 600;
  padding: 11px 22px;
  border: 1px solid var(--blue-300);
  border-radius: 999px;
  white-space: nowrap;
  transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.navbar__cta:hover {
  background: var(--blue-500);
  box-shadow: 0 0 24px rgba(45, 111, 242, 0.5);
}

.navbar__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 6px;
}

.navbar__toggle span {
  width: 22px;
  height: 2px;
  background: var(--white);
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.navbar__toggle.is-open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.navbar__toggle.is-open span:nth-child(2) {
  opacity: 0;
}
.navbar__toggle.is-open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.navbar__mobile {
  display: none;
}

@media (max-width: 880px) {
  .navbar__links,
  .navbar__cta {
    display: none;
  }
  .navbar__toggle {
    display: flex;
  }
  .navbar__mobile {
    flex-direction: column;
    max-height: 0;
    overflow: hidden;
    background: rgba(5, 11, 22, 0.97);
    backdrop-filter: blur(14px);
    transition: max-height 0.35s ease;
    border-bottom: 1px solid transparent;
  }
  .navbar__mobile.is-open {
    max-height: 420px;
    border-bottom: 1px solid var(--line);
  }
  .navbar__mobile a {
    padding: 16px 24px;
    font-size: 1rem;
    font-weight: 500;
    border-top: 1px solid var(--line);
  }
  .navbar__mobile-cta {
    color: var(--blue-300) !important;
    font-weight: 700 !important;
  }
}
