<template>
  <section class="hero-section">
    <v-container>
      <v-stack
        justify="space-between"
        align="center"
        md-direction="column-reverse"
        md-align="center"
        class="position-relative"
      >
        <v-stack direction="column" class="hero-content-container">
          <h1 class="hero-title">
            <span class="text-gradient-headline">Your truth, your legacy.</span>
            <span class="text-gradient-accent hero-title-accent">Forever.</span>
          </h1>
          <v-stack direction="column">
            <app-section-descriptor
              description="Skaina is a next-generation blockchain designed to preserve what truly matters: documents, patents, proofs, records, and digital assets that must never be lost, altered, or destroyed.
               Built for permanence. Engineered for truth. Powered by a decentralized network that protects your legacy — forever."
              class="hero-description"
            />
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
        <div class="hero-image">
          <v-image
            path="images/skaina-sphere.webp"
            alt="Skaina network sphere"
            responsive
            class="hero-sphere"
          />
        </div>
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
@import url('../lib/media-query-helper.css');

.hero-section {
  background: transparent !important;
  padding: 0 0 5rem !important;
  margin-top: 2rem !important;

  @media (--viewport-small) {
    padding: 10px 0 !important;
    margin-top: 1rem !important;
  }
}

.hero-image {
  position: relative;
  max-width: 36rem;
  width: 100%;

  @media (--viewport-medium) {
    margin-right: 0;
  }

  @media (--viewport-small) {
    margin-top: 2rem;
  }
}

.hero-image::before {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.28), transparent 68%);
  animation: sphere-glow 5s ease-in-out infinite;
}

.hero-sphere {
  position: relative;
  display: block;
  animation: sphere-float 9s ease-in-out infinite;
}

@keyframes sphere-glow {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(0.95);
  }

  50% {
    opacity: 1;
    transform: scale(1.06);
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
  .hero-image::before,
  .hero-sphere {
    animation: none;
  }
}

.hero-description {
  margin-block: 2rem;
}

.hero-content-container {
  max-width: 40rem !important;
  margin-top: 4rem !important;

  @media (--viewport-medium) {
    margin-top: 1rem !important;
  }
}

.hero-title {
  margin-block: 0;
  max-width: 30ch;
  font-size: clamp(2.5rem, 5vw, 4.25rem);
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
</style>
