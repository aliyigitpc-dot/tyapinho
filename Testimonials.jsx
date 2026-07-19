.pulse-line {
  width: 100%;
  overflow: hidden;
  line-height: 0;
}

.pulse-line__svg {
  width: 100%;
  height: 40px;
  display: block;
}

.pulse-line__svg path {
  stroke: var(--blue-400);
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
  opacity: 0.75;
}

.pulse-line--divider .pulse-line__svg {
  height: 28px;
}

.pulse-line--divider .pulse-line__svg path {
  stroke: var(--line-strong);
  opacity: 0.5;
}

.pulse-line--hero .pulse-line__svg path {
  stroke-dasharray: 2400;
  stroke-dashoffset: 2400;
  animation: pulse-draw 2.4s ease-out 0.4s forwards;
}

@keyframes pulse-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pulse-line--hero .pulse-line__svg path {
    animation: none;
    stroke-dashoffset: 0;
  }
}
