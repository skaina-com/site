<template>
  <section class="hero-section">
    <v-image
      path="images/hero-bg.webp"
      alt=""
      aria-hidden="true"
      height="100%"
      class="hero-bg"
    />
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
              lineage, and safeguards human authenticity. Testnet goes live Q1
              2027.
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

export default {
  name: 'HeroSection',
  data() {
    return {
      isIntroPlaying: false,
      skainaUrl,
      skainaDashboardUrl,     
    }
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
  width: auto;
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
