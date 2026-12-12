<template>
  <div class="skaina-sphere" aria-hidden="true">
    <svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" role="img">
      <defs>
        <radialGradient id="sk-glow" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stop-color="#22d3ee" stop-opacity="0.28"/>
          <stop offset="75%" stop-color="#3b82f6" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="sk-body" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#3a4656"/>
          <stop offset="35%" stop-color="#121a26"/>
          <stop offset="100%" stop-color="#05080f"/>
        </radialGradient>
        <radialGradient id="sk-node" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#8b97a8"/>
          <stop offset="40%" stop-color="#1a222e"/>
          <stop offset="100%" stop-color="#03050a"/>
        </radialGradient>
        <radialGradient id="sk-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sk-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22d3ee"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <circle cx="260" cy="260" r="256" fill="url(#sk-glow)"/>
      <circle cx="260" cy="260" r="205" fill="url(#sk-body)"/>
      <circle cx="260" cy="260" r="205" fill="none" stroke="url(#sk-rim)" stroke-width="2.5" stroke-opacity="0.75"/>
      <circle cx="260" cy="260" r="214" fill="none" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.25"/>
      <g stroke="#7fb4d6" stroke-width="1.4" fill="none">
        <line x1="209.5" y1="445.2" x2="321.8" y2="440.3" stroke-opacity="0.25"/>
        <line x1="209.5" y1="445.2" x2="225.4" y2="433.2" stroke-opacity="0.34"/>
        <line x1="209.5" y1="445.2" x2="112.7" y2="389.4" stroke-opacity="0.25"/>
        <line x1="321.8" y1="440.3" x2="225.4" y2="433.2" stroke-opacity="0.41"/>
        <line x1="321.8" y1="440.3" x2="399.4" y2="390.7" stroke-opacity="0.30"/>
        <line x1="321.8" y1="440.3" x2="309.8" y2="404.5" stroke-opacity="0.48"/>
        <line x1="225.4" y1="433.2" x2="309.8" y2="404.5" stroke-opacity="0.57"/>
        <line x1="225.4" y1="433.2" x2="157.2" y2="377.0" stroke-opacity="0.57"/>
        <line x1="399.4" y1="390.7" x2="406.4" y2="355.3" stroke-opacity="0.43"/>
        <line x1="399.4" y1="390.7" x2="449.2" y2="280.5" stroke-opacity="0.29"/>
        <line x1="112.7" y1="389.4" x2="157.2" y2="377.0" stroke-opacity="0.47"/>
        <line x1="112.7" y1="389.4" x2="61.8" y2="308.7" stroke-opacity="0.26"/>
        <line x1="309.8" y1="404.5" x2="406.4" y2="355.3" stroke-opacity="0.61"/>
        <line x1="309.8" y1="404.5" x2="251.0" y2="354.5" stroke-opacity="0.74"/>
        <line x1="157.2" y1="377.0" x2="251.0" y2="354.5" stroke-opacity="0.74"/>
        <line x1="157.2" y1="377.0" x2="93.4" y2="303.9" stroke-opacity="0.63"/>
        <line x1="406.4" y1="355.3" x2="449.2" y2="280.5" stroke-opacity="0.45"/>
        <line x1="406.4" y1="355.3" x2="355.6" y2="305.4" stroke-opacity="0.69"/>
        <line x1="61.8" y1="308.7" x2="93.4" y2="303.9" stroke-opacity="0.42"/>
        <line x1="61.8" y1="308.7" x2="77.3" y2="215.3" stroke-opacity="0.35"/>
        <line x1="251.0" y1="354.5" x2="183.4" y2="285.6" stroke-opacity="0.85"/>
        <line x1="449.2" y1="280.5" x2="429.0" y2="237.6" stroke-opacity="0.46"/>
        <line x1="449.2" y1="280.5" x2="425.3" y2="165.4" stroke-opacity="0.32"/>
        <line x1="93.4" y1="303.9" x2="183.4" y2="285.6" stroke-opacity="0.75"/>
        <line x1="93.4" y1="303.9" x2="77.3" y2="215.3" stroke-opacity="0.55"/>
        <line x1="355.6" y1="305.4" x2="429.0" y2="237.6" stroke-opacity="0.70"/>
        <line x1="355.6" y1="305.4" x2="290.6" y2="244.1" stroke-opacity="0.85"/>
        <line x1="183.4" y1="285.6" x2="290.6" y2="244.1" stroke-opacity="0.85"/>
        <line x1="183.4" y1="285.6" x2="149.6" y2="202.1" stroke-opacity="0.82"/>
        <line x1="429.0" y1="237.6" x2="425.3" y2="165.4" stroke-opacity="0.46"/>
        <line x1="429.0" y1="237.6" x2="362.6" y2="182.3" stroke-opacity="0.68"/>
        <line x1="77.3" y1="215.3" x2="149.6" y2="202.1" stroke-opacity="0.62"/>
        <line x1="77.3" y1="215.3" x2="116.4" y2="131.9" stroke-opacity="0.42"/>
        <line x1="290.6" y1="244.1" x2="362.6" y2="182.3" stroke-opacity="0.84"/>
        <line x1="290.6" y1="244.1" x2="237.1" y2="162.2" stroke-opacity="0.85"/>
        <line x1="425.3" y1="165.4" x2="370.5" y2="97.1" stroke-opacity="0.23"/>
        <line x1="425.3" y1="165.4" x2="363.3" y2="108.8" stroke-opacity="0.43"/>
        <line x1="149.6" y1="202.1" x2="237.1" y2="162.2" stroke-opacity="0.79"/>
        <line x1="362.6" y1="182.3" x2="363.3" y2="108.8" stroke-opacity="0.65"/>
        <line x1="116.4" y1="131.9" x2="198.3" y2="79.1" stroke-opacity="0.24"/>
        <line x1="116.4" y1="131.9" x2="179.0" y2="106.2" stroke-opacity="0.48"/>
        <line x1="370.5" y1="97.1" x2="363.3" y2="108.8" stroke-opacity="0.34"/>
        <line x1="370.5" y1="97.1" x2="284.0" y2="67.3" stroke-opacity="0.20"/>
        <line x1="237.1" y1="162.2" x2="179.0" y2="106.2" stroke-opacity="0.71"/>
        <line x1="237.1" y1="162.2" x2="275.6" y2="90.3" stroke-opacity="0.71"/>
        <line x1="198.3" y1="79.1" x2="179.0" y2="106.2" stroke-opacity="0.36"/>
        <line x1="198.3" y1="79.1" x2="284.0" y2="67.3" stroke-opacity="0.19"/>
        <line x1="363.3" y1="108.8" x2="275.6" y2="90.3" stroke-opacity="0.57"/>
        <line x1="179.0" y1="106.2" x2="275.6" y2="90.3" stroke-opacity="0.60"/>
        <line x1="284.0" y1="67.3" x2="275.6" y2="90.3" stroke-opacity="0.43"/>
      </g>
      <circle cx="370.5" cy="97.1" r="3.9" fill="url(#sk-node)"/>
      <circle cx="209.5" cy="445.2" r="4.4" fill="url(#sk-node)"/>
      <circle cx="61.8" cy="308.7" r="4.7" fill="url(#sk-node)"/>
      <circle cx="284.0" cy="67.3" r="5.2" fill="url(#sk-node)"/>
      <circle cx="399.4" cy="390.7" r="5.4" fill="url(#sk-node)"/>
      <circle cx="112.7" cy="389.4" r="5.8" fill="url(#sk-node)"/>
      <circle cx="425.3" cy="165.4" r="5.9" fill="url(#sk-node)"/>
      <circle cx="321.8" cy="440.3" r="5.9" fill="url(#sk-node)"/>
      <circle cx="116.4" cy="131.9" r="6.4" fill="url(#sk-node)"/>
      <circle cx="363.3" cy="108.8" r="8.4" fill="url(#sk-node)"/>
      <circle cx="406.4" cy="355.3" r="8.9" fill="url(#sk-node)"/>
      <circle cx="179.0" cy="106.2" r="9.0" fill="url(#sk-node)"/>
      <circle cx="275.6" cy="90.3" r="9.1" fill="url(#sk-node)"/>
      <circle cx="93.4" cy="303.9" r="9.3" fill="url(#sk-node)"/>
      <circle cx="157.2" cy="377.0" r="9.5" fill="url(#sk-node)"/>
      <circle cx="309.8" cy="404.5" r="9.6" fill="url(#sk-node)"/>
      <circle cx="149.6" cy="202.1" r="10.9" fill="url(#sk-node)"/>
      <circle cx="355.6" cy="305.4" r="11.4" fill="url(#sk-node)"/>
      <circle cx="237.1" cy="162.2" r="11.7" fill="url(#sk-node)"/>
      <circle cx="183.4" cy="285.6" r="12.3" fill="url(#sk-node)"/>
      <g class="pulse" style="animation-delay:0.0s"><circle cx="198.3" cy="79.1" r="7.9" fill="url(#sk-halo)"/><circle cx="198.3" cy="79.1" r="3.2" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:1.2s"><circle cx="449.2" cy="280.5" r="12.9" fill="url(#sk-halo)"/><circle cx="449.2" cy="280.5" r="3.2" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:0.6s"><circle cx="77.3" cy="215.3" r="17.0" fill="url(#sk-halo)"/><circle cx="77.3" cy="215.3" r="4.3" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:1.2s"><circle cx="225.4" cy="433.2" r="17.6" fill="url(#sk-halo)"/><circle cx="225.4" cy="433.2" r="4.4" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:1.2s"><circle cx="429.0" cy="237.6" r="20.0" fill="url(#sk-halo)"/><circle cx="429.0" cy="237.6" r="5.0" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:1.2s"><circle cx="362.6" cy="182.3" r="24.0" fill="url(#sk-halo)"/><circle cx="362.6" cy="182.3" r="6.0" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:0.0s"><circle cx="251.0" cy="354.5" r="26.0" fill="url(#sk-halo)"/><circle cx="251.0" cy="354.5" r="6.5" fill="#7be9ff"/></g>
      <g class="pulse" style="animation-delay:1.2s"><circle cx="290.6" cy="244.1" r="28.0" fill="url(#sk-halo)"/><circle cx="290.6" cy="244.1" r="7.0" fill="#7be9ff"/></g>
    </svg>
  </div>
</template>

<script>
export default {
  name: 'SkainaSphere',
}
</script>

<style scoped>
.skaina-sphere {
  width: 100%;
  max-width: 36rem;
  aspect-ratio: 1;
  animation: sphere-float 9s ease-in-out infinite;
}

.skaina-sphere svg {
  display: block;
  width: 100%;
  height: 100%;
}

.pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: node-pulse 3.2s ease-in-out infinite;
}

@keyframes node-pulse {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.9);
  }

  50% {
    opacity: 1;
    transform: scale(1.12);
  }
}

@keyframes sphere-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .skaina-sphere,
  .pulse {
    animation: none;
  }
}
</style>
