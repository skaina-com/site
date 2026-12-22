<template>
  <div class="about">
    <!-- Intro -->
    <section class="about-section about-intro">
      <v-container>
        <p class="about-eyebrow"><span>|</span> What is Skaina?</p>
        <h1 class="about-title">
          <span class="text-gradient-headline">Proof of Reality</span>
          <span class="text-gradient-accent">in an AI World.</span>
        </h1>
        <p class="about-lead about-lead-accent">
          Skaina is the decentralized trust layer for AI—cryptographically
          verifying human-created content, authentic training datasets, and
          digital provenance on-chain.
        </p>
        <p class="about-lead">
          As synthetic media floods the internet, knowing what is real becomes
          priceless. Skaina provides an immutable verification network that
          proves content origin, tracks AI training data lineage, and
          safeguards human authenticity.
        </p>
      </v-container>
    </section>

    <!-- Mission / Vision -->
    <section class="about-section">
      <v-container>
        <p class="about-eyebrow"><span>|</span> Our mission</p>
        <h2 class="about-heading">Skaina Vision</h2>

        <div class="about-duo">
          <article class="about-card">
            <h3 class="about-card-label">Vision</h3>
            <p>
              A world where anyone can tell what is real, and where human
              creativity and authentic data can always be proven.
            </p>
          </article>
          <article class="about-card">
            <h3 class="about-card-label">Mission</h3>
            <p>
              To build the decentralized trust layer for AI: a neutral,
              tamper-resistant network that verifies content origin, dataset
              lineage and human authenticity on-chain.
            </p>
          </article>
        </div>

        <p class="about-statement">
          Skaina is not just a blockchain — it is the trust layer for an AI
          world.
        </p>
        <p class="about-body">
          As AI-generated media becomes indistinguishable from the real thing,
          trust can no longer rely on appearances. Skaina makes authenticity
          verifiable: a permanent, public record of where content came from and
          who created it.
        </p>
      </v-container>
    </section>

    <!-- What Skaina verifies -->
    <section class="about-section">
      <v-container>
        <p class="about-eyebrow"><span>|</span> What we verify</p>
        <h2 class="about-heading">Three things worth proving</h2>
        <div class="about-pillars">
          <article
            v-for="cap in capabilities"
            :key="cap.title"
            class="about-card about-pillar"
          >
            <div class="about-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path v-for="(d, i) in cap.icon" :key="i" :d="d" />
              </svg>
            </div>
            <h3 class="about-pillar-title">{{ cap.title }}</h3>
            <p class="about-pillar-text">{{ cap.text }}</p>
          </article>
        </div>
      </v-container>
    </section>

    <!-- Principles -->
    <section class="about-section">
      <v-container>
        <p class="about-eyebrow"><span>|</span> Our principles</p>
        <h2 class="about-heading">Built to be trusted</h2>
        <div class="about-pillars">
          <article
            v-for="pillar in pillars"
            :key="pillar.title"
            class="about-card about-pillar"
          >
            <div class="about-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path v-for="(d, i) in pillar.icon" :key="i" :d="d" />
              </svg>
            </div>
            <h3 class="about-pillar-title">{{ pillar.title }}</h3>
            <ul class="about-list">
              <li v-for="item in pillar.items" :key="item.term">
                <strong>{{ item.term }}:</strong> {{ item.text }}
              </li>
            </ul>
          </article>
        </div>
      </v-container>
    </section>

    <!-- Contact -->
    <section class="about-section about-contact">
      <v-container>
        <p class="about-eyebrow"><span>|</span> Contact</p>
        <h2 class="about-heading">GET IN TOUCH</h2>
        <p class="about-body">
          Email:
          <a href="mailto:hello@skaina.com" class="about-mail">
            hello@skaina.com
          </a>
        </p>
      </v-container>
    </section>
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: 'About Us - Skaina',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Skaina is the decentralized trust layer for AI—cryptographically verifying human-created content, authentic training datasets, and digital provenance on-chain.',
        },
      ],
    }
  },
  data() {
    return {
      capabilities: [
        {
          title: 'Content Origin',
          icon: [
            'M7 3h7l5 5v13H7z',
            'M14 3v5h5',
            'M10 14l2 2 3-4',
          ],
          text: 'Prove that content was created by a real person. Each proof is anchored on-chain and can be checked by anyone, anywhere.',
        },
        {
          title: 'Training Data Lineage',
          icon: [
            'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z',
            'M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6',
            'M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
          ],
          text: 'Track where datasets come from and how they change over time, so you can show exactly what an AI model was trained on.',
        },
        {
          title: 'Human Authenticity',
          icon: [
            'M12 12a4 4 0 100-8 4 4 0 000 8z',
            'M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1',
          ],
          text: 'Give real creators a verifiable signal of authorship that travels with their work, in a world flooded with synthetic media.',
        },
      ],
      pillars: [
        {
          title: 'Immutability',
          icon: [
            'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1',
            'M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',
          ],
          items: [
            {
              term: 'Tamper-Proof Records',
              text: 'Once a proof is recorded on-chain, it cannot be modified or deleted without detection.',
            },
            {
              term: 'Audit Trail',
              text: 'Every registration and verification generates a cryptographic record, enabling full traceability from source to output.',
            },
            {
              term: 'Verifiable Integrity',
              text: 'Historical proofs remain intact and independently verifiable by anyone.',
            },
          ],
        },
        {
          title: 'Privacy',
          icon: [
            'M5 11h14a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1v-7a1 1 0 011-1z',
            'M8 11V8a4 4 0 018 0v3',
          ],
          items: [
            {
              term: 'User-Controlled Data',
              text: 'Creators decide what they share and with whom.',
            },
            {
              term: 'Confidential Verification',
              text: 'Authenticity can be proven without exposing the underlying content.',
            },
            {
              term: 'Minimal Exposure',
              text: 'The system avoids unnecessary data collection and sharing.',
            },
          ],
        },
        {
          title: 'Security',
          icon: [
            'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z',
            'M9 12l2 2 4-4',
          ],
          items: [
            {
              term: 'Data Protection',
              text: 'Uses advanced encryption to secure data at rest and in transit.',
            },
            {
              term: 'Access Control',
              text: 'Role-based authentication ensures only authorized users can access sensitive data.',
            },
            {
              term: 'Threat Resistance',
              text: 'Defends against tampering, spoofing, and unauthorized access.',
            },
          ],
        },
      ],
    }
  },
}
</script>

<style scoped>
.about-section {
  padding: 3.5rem 0;
  background-color: transparent !important;
}

.about-intro {
  padding-top: 5rem;
  background: radial-gradient(
    ellipse 55% 70% at 85% 30%,
    rgba(34, 211, 238, 0.1),
    transparent 70%
  );
}

.about-eyebrow {
  margin: 0 0 1rem;
  color: var(--color-blue);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

.about-eyebrow span {
  margin-right: 0.5rem;
  font-weight: 900;
}

.about-title {
  margin: 0 0 1.5rem;
  font-size: clamp(2.2rem, 5.5vw, 3.75rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.about-heading {
  margin: 0 0 2rem;
  color: var(--color-text);
  font-size: clamp(1.75rem, 3.6vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.about-title > span {
  display: block;
}

.about-pillar-text {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.about-lead {
  max-width: 46rem;
  margin: 0 0 1rem;
  color: var(--color-text-muted);
  font-size: 1.2rem;
  line-height: 1.7;
}

.about-lead-accent {
  color: var(--color-text);
}

.about-duo {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.about-card {
  padding: 1.75rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: linear-gradient(
    160deg,
    rgba(14, 24, 41, 0.85),
    rgba(8, 13, 23, 0.85)
  );
  box-shadow: 0 0 32px rgba(34, 211, 238, 0.06);
}

.about-card p {
  margin: 0;
  color: var(--color-text);
  font-size: 1.15rem;
  line-height: 1.6;
}

.about-card-label {
  margin: 0 0 0.75rem;
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.about-statement {
  max-width: 46rem;
  margin: 0 0 1rem;
  color: var(--color-text);
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.4;
}

.about-body {
  max-width: 46rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1.1rem;
  line-height: 1.7;
}

.about-pillars {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.about-pillar {
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
}

.about-pillar:hover {
  border-color: rgba(34, 211, 238, 0.45);
  box-shadow: 0 0 36px rgba(34, 211, 238, 0.16);
  transform: translateY(-3px);
}

.about-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: 1.25rem;
  border: 1px solid rgba(34, 211, 238, 0.4);
  border-radius: 0.75rem;
  background: rgba(34, 211, 238, 0.08);
  color: var(--color-blue);
}

.about-icon svg {
  width: 1.6rem;
  height: 1.6rem;
}

.about-pillar-title {
  margin: 0 0 1rem;
  color: var(--color-text);
  font-size: 1.5rem;
  font-weight: 700;
}

.about-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.about-list li {
  position: relative;
  padding-left: 1.25rem;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1.6;
}

.about-list li + li {
  margin-top: 0.9rem;
}

.about-list li::before {
  content: '';
  position: absolute;
  top: 0.6em;
  left: 0;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--color-blue);
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.7);
}

.about-list strong {
  color: var(--color-text);
  font-weight: 600;
}

.about-contact {
  padding-bottom: 5rem;
}

.about-mail {
  color: var(--color-blue);
  font-weight: 600;
}

.about-mail:hover {
  text-decoration: underline;
}

@media (max-width: 1023px) {
  .about-pillars {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .about-section {
    padding: 2.5rem 0;
  }

  .about-intro {
    padding-top: 3rem;
  }

  .about-duo {
    grid-template-columns: 1fr;
  }

  .about-lead {
    font-size: 1.05rem;
  }
}
</style>
