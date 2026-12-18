<template>
  <section class="hero-section">
    <div class="hero-bg" aria-hidden="true">
      <v-image
        path="images/hero-bg.webp"
        alt=""
        height="100%"
        class="hero-bg-img"
      />
      <svg
        class="hero-glow"
        viewBox="0 0 1727 576"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="hero-halo">
            <stop offset="0%" stop-color="#9ff0ff" stop-opacity="0.9" />
            <stop offset="35%" stop-color="#22d3ee" stop-opacity="0.45" />
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0" />
          </radialGradient>
        </defs>
        <g
          v-for="(n, i) in nodes"
          :key="i"
          class="node-glow"
          :style="nodeStyle(i)"
        >
          <circle
            :cx="n[0]"
            :cy="n[1]"
            :r="n[2] * (n[3] ? 3.2 : 2.3)"
            fill="url(#hero-halo)"
          />
          <circle
            v-if="n[3]"
            :cx="n[0]"
            :cy="n[1]"
            :r="n[2] * 0.5"
            fill="#c9f7ff"
          />
        </g>
      </svg>
    </div>
    <v-container class="hero-container">
      <v-stack
        justify="space-between"
        align="center"
        md-direction="column-reverse"
        md-align="center"
        class="position-relative"
      >
        <v-stack direction="column" class="hero-content-container">
          <h1 class="hero-title">
            <span class="text-gradient-headline">Proof of Reality</span>
            <span class="text-gradient-accent hero-title-accent">in an AI World.</span>
          </h1>
          <v-stack direction="column">
            <p class="hero-subtext">
              As synthetic media floods the internet, knowing what is real
              becomes priceless. Skaina provides an immutable verification
              network that proves content origin, tracks AI training data
              lineage, and safeguards human authenticity.
            </p>
            <v-stack align="center" gap="1.5rem" sm-gap="1rem" wrap>
              <div class="cta-button">
                <router-link
                  v-slot="{ navigate, href }"
                  to="/whitepaper"
                  custom
                >
                  <a :href="href" class="cta-link" @click="navigate">
                    <v-button label="WHITEPAPER" />
                  </a>
                </router-link>
              </div>

              <a
                href="https://discord.gg/64wUyf78fN"
                target="_blank"
                rel="noopener noreferrer"
                class="cta-link"
              >
                <v-button variant="outline" label="DISCORD" />
              </a>
            </v-stack>
          </v-stack>
        </v-stack>
      </v-stack>
    </v-container>
  </section>
</template>
<script>
const skainaUrl = process.env.skainaBookDemoUrl
const skainaDashboardUrl = process.env.skainaDashboardUrl

// [x, y, radius, isRingNode] in the 1727x576 coordinate space of hero-bg.webp
const NODES = [
  [1320, 41, 16, 0],
  [1200, 89, 12, 0],
  [1360, 109, 14, 0],
  [1433, 164, 19, 0],
  [1511, 91, 13, 0],
  [1283, 205, 21, 0],
  [1154, 218, 14, 0],
  [1109, 201, 14, 0],
  [1565, 220, 14, 0],
  [1594, 214, 15, 0],
  [1186, 309, 18, 0],
  [1512, 332, 19, 0],
  [1093, 338, 14, 0],
  [1594, 389, 14, 0],
  [1273, 416, 19, 0],
  [1364, 459, 16, 0],
  [1494, 466, 15, 0],
  [1354, 532, 14, 0],
  [1450, 532, 16, 0],
  [1191, 486, 11, 0],
  [1311, 104, 9, 1],
  [1366, 278, 15, 1],
  [1456, 388, 10, 1],
  [1581, 377, 7, 1],
  [1602, 314, 8, 1],
  [1327, 508, 9, 1],
  [1256, 519, 9, 1],
  [1418, 91, 7, 1],
  [1553, 178, 6, 1],
]

export default {
  name: 'HeroSection',
  data() {
    return {
      isIntroPlaying: false,
      skainaUrl,
      skainaDashboardUrl,
      nodes: NODES,
    }
  },
  methods: {
    // Deterministic, staggered timing so each ball flashes on its own rhythm
    nodeStyle(i) {
      const duration = 4 + ((i * 7) % 11) * 0.45
      const delay = -((i * 13) % 17) * 0.55
      return {
        animationDuration: `${duration.toFixed(2)}s`,
        animationDelay: `${delay.toFixed(2)}s`,
      }
    },
  },
}
</script>

<style>
.hero-section {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(26rem, 33vw, 42rem);
  overflow: hidden;
  background: transparent !important;
  padding: 3rem 0 !important;
  margin-top: 0 !important;
}

.hero-bg {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  height: 100%;
  aspect-ratio: 1727 / 576;
  max-width: none;
  pointer-events: none;
  -webkit-mask-image:
    linear-gradient(to right, transparent 0%, #000 38%),
    linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, transparent 0%, #000 38%),
    linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
  mask-composite: intersect;
}

.hero-bg-img {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

.hero-glow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mix-blend-mode: screen;
}

.node-glow {
  opacity: 0;
  animation-name: node-flash;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes node-flash {
  0%,
  52%,
  100% {
    opacity: 0;
  }

  62% {
    opacity: 1;
  }

  70% {
    opacity: 0.35;
  }

  78% {
    opacity: 0.85;
  }

  90% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .node-glow {
    animation: none;
    opacity: 0.25;
  }
}

.hero-container {
  position: relative;
  z-index: 1;
  width: 100%;
}

.hero-section button {
  min-width: 11rem;
  padding: 0.95rem 2.25rem !important;
  font-size: 1rem !important;
  font-weight: 600 !important;
  letter-spacing: 0.04em;
}

.hero-subtext {
  max-width: 36rem;
  margin: 1.5rem 0 2.25rem;
  color: var(--color-text-muted);
  font-size: 1.1rem;
  line-height: 1.7;
}

.hero-content-container {
  max-width: 46rem !important;
  margin-top: 0 !important;
}

.hero-title {
  margin-block: 0;
  font-size: clamp(1.9rem, 6.5vw, 3.1rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.hero-title > span {
  display: block;
}

.hero-title-accent {
  filter: drop-shadow(0 0 22px rgba(34, 211, 238, 0.35));
}

@media (min-width: 768px) {
  .hero-title > span {
    white-space: nowrap;
  }
}

@media (max-width: 767px) {
  .hero-section {
    padding: 1.5rem 0 2rem !important;
  }

  .hero-subtext {
    font-size: 1rem;
  }

  .hero-bg {
    opacity: 0.4;
  }
}

</style>
