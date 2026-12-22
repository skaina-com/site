<template>
  <div class="wp">
    <!-- Cover -->
    <header class="wp-cover">
      <v-container>
        <p class="wp-eyebrow"><span>|</span> Whitepaper · Draft · December 2026</p>
        <h1 class="wp-cover-title">
          <span class="text-gradient-headline">Proof of Reality</span>
          <span class="text-gradient-accent">in an AI World.</span>
        </h1>
        <p class="wp-cover-lead">
          Skaina is the decentralized trust layer for AI—cryptographically
          verifying human-created content, authentic training datasets, and
          digital provenance on-chain.
        </p>
      </v-container>
    </header>

    <v-container>
      <div class="wp-layout">
        <!-- Table of contents -->
        <aside class="wp-toc" aria-label="Table of contents">
          <p class="wp-toc-title">Contents</p>
          <ol>
            <li
              v-for="(section, index) in sections"
              :key="section.id"
              :class="{ active: activeSection === index }"
            >
              <a :href="'#' + section.id" @click.prevent="scrollToSection(index)">
                <span class="wp-toc-num">{{ pad(index + 1) }}</span>
                {{ section.title }}
              </a>
            </li>
          </ol>
        </aside>

        <!-- Content -->
        <div class="wp-content">
          <section
            v-for="(section, index) in sections"
            :id="section.id"
            :key="section.id"
            :ref="'section-' + index"
            class="wp-section"
          >
            <p class="wp-section-num">{{ pad(index + 1) }}</p>
            <h2 class="wp-section-title">{{ section.title }}</h2>

            <div
              v-for="(block, bi) in section.blocks"
              :key="bi"
              class="wp-block"
            >
              <!-- paragraph -->
              <p v-if="block.type === 'p'" class="wp-p">{{ block.text }}</p>

              <!-- callout -->
              <div v-else-if="block.type === 'callout'" class="wp-callout">
                <p v-if="block.title" class="wp-callout-title">
                  {{ block.title }}
                </p>
                <p class="wp-callout-text">{{ block.text }}</p>
              </div>

              <!-- bullet list with bold terms -->
              <ul v-else-if="block.type === 'list'" class="wp-list">
                <li v-for="item in block.items" :key="item.term">
                  <strong>{{ item.term }}</strong>
                  <span v-if="item.text"> {{ item.text }}</span>
                </li>
              </ul>

              <!-- cards -->
              <div
                v-else-if="block.type === 'cards'"
                class="wp-cards"
                :class="'wp-cards-' + block.items.length"
              >
                <article
                  v-for="item in block.items"
                  :key="item.title"
                  class="wp-card"
                >
                  <h3 class="wp-card-title">{{ item.title }}</h3>
                  <p class="wp-card-text">{{ item.text }}</p>
                </article>
              </div>

              <!-- steps -->
              <ol v-else-if="block.type === 'steps'" class="wp-steps">
                <li
                  v-for="(item, si) in block.items"
                  :key="item.title"
                  class="wp-step"
                >
                  <span class="wp-step-num">{{ si + 1 }}</span>
                  <div>
                    <h3 class="wp-step-title">{{ item.title }}</h3>
                    <p class="wp-step-text">{{ item.text }}</p>
                  </div>
                </li>
              </ol>

              <!-- specification table -->
              <dl v-else-if="block.type === 'specs'" class="wp-specs">
                <div v-for="row in block.rows" :key="row[0]" class="wp-spec">
                  <dt>{{ row[0] }}</dt>
                  <dd>{{ row[1] }}</dd>
                </div>
              </dl>

              <!-- supply split bar -->
              <div v-else-if="block.type === 'split'" class="wp-split">
                <div class="wp-split-bar" role="img" :aria-label="block.label">
                  <div
                    v-for="(part, pi) in block.parts"
                    :key="part.label"
                    class="wp-split-part"
                    :class="'wp-split-part-' + pi"
                    :style="{ width: part.pct + '%' }"
                  >
                    {{ part.pct }}%
                  </div>
                </div>
                <ul class="wp-split-legend">
                  <li
                    v-for="(part, pi) in block.parts"
                    :key="part.label"
                    class="wp-legend-item"
                  >
                    <span
                      class="wp-split-dot"
                      :class="'wp-split-part-' + pi"
                    ></span>
                    <strong>{{ part.label }}</strong>
                    <span class="wp-split-note">{{ part.note }}</span>
                  </li>
                </ul>
              </div>

              <!-- roadmap -->
              <div v-else-if="block.type === 'timeline'" class="wp-timeline">
                <article
                  v-for="item in block.items"
                  :key="item.phase"
                  class="wp-phase"
                >
                  <p class="wp-phase-when">{{ item.when }}</p>
                  <h3 class="wp-phase-title">
                    {{ item.phase }} — {{ item.title }}
                  </h3>
                  <ul>
                    <li v-for="point in item.points" :key="point">
                      {{ point }}
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: 'Whitepaper - Skaina',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'The Skaina whitepaper: the decentralized trust layer for AI—cryptographically verifying human-created content, authentic training datasets, and digital provenance on-chain.',
        },
      ],
    }
  },
  data() {
    return {
      activeSection: 0,
      sections: [
        {
          id: 'abstract',
          title: 'Abstract',
          blocks: [
            {
              type: 'p',
              text: 'Skaina is a decentralized trust layer for AI. As synthetic media floods the internet, knowing what is real becomes priceless. Skaina provides an immutable verification network that cryptographically proves content origin, tracks the lineage of AI training data, and safeguards human authenticity.',
            },
            {
              type: 'p',
              text: 'Proofs are recorded on a purpose-built Layer 1 blockchain with instant finality, where anyone can check them and no one can quietly change them. Authenticity can then be verified without relying on any single company, platform or authority.',
            },
          ],
        },
        {
          id: 'problem',
          title: 'The Problem',
          blocks: [
            {
              type: 'cards',
              items: [
                {
                  title: 'Synthetic media at scale',
                  text: 'Generative AI can now produce text, images, audio and video that are increasingly hard to tell apart from human work. Detection tools are locked in an arms race.',
                },
                {
                  title: 'Opaque training data',
                  text: 'Few organizations can show exactly what an AI model was trained on, where that data came from, or whether its owners agreed to its use.',
                },
                {
                  title: 'Creators without proof',
                  text: 'Real people have no portable, verifiable way to show that they made something, and when they made it.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Trust is shifting from what content looks like to where it came from. That requires a neutral record that no single party controls.',
            },
          ],
        },
        {
          id: 'vision',
          title: 'Vision & Mission',
          blocks: [
            {
              type: 'p',
              text: 'Vision: a world where anyone can tell what is real, and where human creativity and authentic data can always be proven.',
            },
            {
              type: 'p',
              text: 'Mission: to build the decentralized trust layer for AI, a neutral, tamper-resistant network that verifies content origin, dataset lineage and human authenticity on-chain.',
            },
            {
              type: 'callout',
              text: 'Skaina is not just a blockchain. It is the trust layer for an AI world.',
            },
          ],
        },
        {
          id: 'verifies',
          title: 'What Skaina Verifies',
          blocks: [
            {
              type: 'cards',
              items: [
                {
                  title: 'Content Origin',
                  text: 'Proof that a piece of content was created by a specific person or organization at a specific time, anchored on-chain and checkable by anyone.',
                },
                {
                  title: 'Training Data Lineage',
                  text: 'A verifiable record of where datasets come from and how they change, so the data behind an AI model can be traced and documented.',
                },
                {
                  title: 'Human Authenticity',
                  text: 'A verifiable signal of human authorship that travels with the work, helping real creators stand apart from synthetic media.',
                },
              ],
            },
          ],
        },
        {
          id: 'how-it-works',
          title: 'How It Works',
          blocks: [
            {
              type: 'steps',
              items: [
                {
                  title: 'Fingerprint',
                  text: 'Content or a dataset is turned into a unique cryptographic fingerprint (a hash). The original does not need to be shared.',
                },
                {
                  title: 'Attest',
                  text: 'The creator, publisher or data provider signs a statement about the item: who made it, when, and under which terms.',
                },
                {
                  title: 'Anchor',
                  text: 'The fingerprint and signed statement are anchored on the Skaina blockchain with a timestamp, forming a permanent record.',
                },
                {
                  title: 'Verify',
                  text: 'Anyone can recompute the fingerprint and compare it with the chain to confirm the origin and detect any later change.',
                },
                {
                  title: 'Trace',
                  text: 'Derived works and datasets link back to their sources, building a verifiable chain of lineage.',
                },
              ],
            },
            {
              type: 'callout',
              title: 'What Skaina does and does not do',
              text: 'Skaina proves provenance: where something came from and that it has not been changed since. It does not judge whether content is true, and it does not detect AI-generated content on its own.',
            },
          ],
        },
        {
          id: 'use-cases',
          title: 'Use Cases',
          blocks: [
            {
              type: 'cards',
              items: [
                {
                  title: 'Creators & media',
                  text: 'Register work at the moment of creation and keep portable proof of authorship.',
                },
                {
                  title: 'Publishers & newsrooms',
                  text: 'Attach verifiable origin to images, video and reporting before it is copied and reshared.',
                },
                {
                  title: 'AI labs & data providers',
                  text: 'Document where training data came from and under which terms it was used.',
                },
                {
                  title: 'Enterprises & legal',
                  text: 'Keep tamper-evident records of documents, evidence and intellectual property.',
                },
              ],
            },
          ],
        },
        {
          id: 'principles',
          title: 'Core Principles',
          blocks: [
            {
              type: 'list',
              items: [
                {
                  term: 'Immutability:',
                  text: 'Once a proof is recorded, it cannot be removed or altered without detection.',
                },
                {
                  term: 'Integrity:',
                  text: 'Every block and transaction is cryptographically verifiable.',
                },
                {
                  term: 'Neutrality:',
                  text: 'No central authority can censor, modify, or intercept records.',
                },
                {
                  term: 'Privacy by design:',
                  text: 'Verification relies on fingerprints and signatures, so original content does not need to be exposed.',
                },
                {
                  term: 'Longevity:',
                  text: 'Designed to stay verifiable for decades.',
                },
                {
                  term: 'Utility:',
                  text: 'Built for secure, high-volume anchoring of proofs.',
                },
              ],
            },
          ],
        },
        {
          id: 'architecture',
          title: 'Architecture & Specifications',
          blocks: [
            {
              type: 'p',
              text: 'Skaina uses a layered architecture to balance speed, security and storage efficiency.',
            },
            {
              type: 'list',
              items: [
                {
                  term: 'Layer 1:',
                  text: 'Core blockchain with sidechain-based scaling support.',
                },
                {
                  term: 'Consensus engine:',
                  text: 'Tendermint Core, combining PoS and dBFT.',
                },
                {
                  term: 'Delegated PoS:',
                  text: 'BFT-based consensus core with delegated participation.',
                },
                {
                  term: 'Instant finality:',
                  text: 'Handles validation, settlement and security.',
                },
              ],
            },
            {
              type: 'specs',
              rows: [
                ['Block time', '2 seconds'],
                ['Block size', 'Up to 20 MB'],
                ['Validators', 'Up to 51'],
                ['Minimum stake per validator', '5,000,000 SKA'],
                ['Validator rotation', 'Enabled'],
                ['Slashing (jail)', 'Yes (disabled on testnet)'],
              ],
            },
          ],
        },
        {
          id: 'tokenomics',
          title: 'Tokenomics',
          blocks: [
            {
              type: 'specs',
              rows: [
                ['Native token', 'SKA'],
                ['Total supply', '1,000,000,000 SKA (fixed)'],
                ['Block rewards', '750,000,000 SKA (75%) over 20 years'],
                ['Block reward', '2.375 SKA per block'],
                ['Genesis reserve', '250,000,000 SKA (25%)'],
              ],
            },
            {
              type: 'split',
              label: 'SKA supply: 75% block rewards, 25% genesis reserve',
              parts: [
                {
                  label: 'Block rewards',
                  pct: 75,
                  note: 'Earned by validators and delegators for securing the network.',
                },
                {
                  label: 'Genesis reserve',
                  pct: 25,
                  note: 'Development, ecosystem and community.',
                },
              ],
            },
            {
              type: 'callout',
              title: 'No token sale',
              text: 'The Skaina team does not sell SKA. There is no presale, private sale or public sale. SKA is earned by doing useful work for the network.',
            },
            {
              type: 'p',
              text: 'The genesis reserve is used for the following purposes:',
            },
            {
              type: 'list',
              items: [
                {
                  term: 'Protocol development:',
                  text: 'Funding the core engineering of the network.',
                },
                {
                  term: 'Ecosystem and partnerships:',
                  text: 'Grants and integrations that bring real use of the network.',
                },
                {
                  term: 'Validator bootstrapping:',
                  text: 'Delegated stake for independent validators, reduced over time as the network decentralizes.',
                },
                {
                  term: 'Community distribution:',
                  text: 'Rewards for early contributors, subject to vesting.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Detailed allocation and vesting schedules will be published before mainnet launch.',
            },
          ],
        },
        {
          id: 'utility',
          title: 'Token Utility',
          blocks: [
            {
              type: 'p',
              text: 'SKA is the native utility token of the Skaina blockchain and is required to interact with the protocol.',
            },
            {
              type: 'list',
              items: [
                {
                  term: 'Transaction fees:',
                  text: 'SKA pays for transactions and on-chain operations.',
                },
                {
                  term: 'Data anchoring:',
                  text: 'Anchoring fingerprints, signatures and proofs requires SKA.',
                },
                {
                  term: 'Network security:',
                  text: 'Validators and delegators stake SKA to secure the network and take part in consensus.',
                },
                {
                  term: 'Governance:',
                  text: 'SKA gives the right to take part in protocol governance, directly or through delegation.',
                },
              ],
            },
            {
              type: 'p',
              text: 'Further utility is under research, such as staking-backed attestations by verified issuers like publishers, device makers and dataset curators. Detailed economic parameters will be defined in Whitepaper 2.0.',
            },
          ],
        },
        {
          id: 'governance',
          title: 'Governance',
          blocks: [
            {
              type: 'p',
              text: 'Skaina governance is decentralized and community-driven, designed to balance network security, long-term stability and broad participation.',
            },
            {
              type: 'list',
              items: [
                {
                  term: 'Validators',
                  text: 'produce blocks, validate transactions and maintain consensus.',
                },
                {
                  term: 'Delegators',
                  text: 'delegate SKA to trusted validators, taking part in security and governance without running infrastructure.',
                },
                {
                  term: 'Token holders',
                  text: 'vote on protocol upgrades, economic parameters and ecosystem initiatives, directly or through delegated voting power.',
                },
              ],
            },
          ],
        },
        {
          id: 'roadmap',
          title: 'Roadmap',
          blocks: [
            {
              type: 'timeline',
              items: [
                {
                  when: 'Foundation',
                  phase: 'Phase 1',
                  title: 'Foundation',
                  points: [
                    'Blockchain architecture and cryptographic model',
                    'Whitepaper release',
                  ],
                },
                {
                  when: 'Q1 2027',
                  phase: 'Phase 2',
                  title: 'Testnet',
                  points: [
                    'Public testnet',
                    'Block explorer',
                    'Wallet',
                  ],
                },
                {
                  when: 'To be announced',
                  phase: 'Phase 3',
                  title: 'Mainnet',
                  points: [
                    'Validator onboarding',
                    'Genesis distribution under the published schedule',
                  ],
                },
                {
                  when: 'To be announced',
                  phase: 'Phase 4',
                  title: 'Ecosystem',
                  points: [
                    'L2 data anchoring protocol',
                    'Developer SDK',
                    'Integrations with publishers, AI labs and institutions',
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'disclaimer',
          title: 'Risks & Disclaimer',
          blocks: [
            {
              type: 'p',
              text: 'This document is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any token or security, and it is not financial, legal or tax advice.',
            },
            {
              type: 'p',
              text: 'The details described here are subject to change as the project develops. SKA is a utility token intended for use on the Skaina network. The Skaina team does not sell it and makes no promise about its value or about whether it will be available on any market.',
            },
            {
              type: 'p',
              text: 'Using blockchain technology involves risk, including software vulnerabilities, changes in regulation, and uncertain adoption. Do your own research before taking part.',
            },
          ],
        },
        {
          id: 'conclusion',
          title: 'Conclusion',
          blocks: [
            {
              type: 'p',
              text: 'As the internet fills with synthetic media, proof of reality becomes infrastructure. Skaina is the decentralized trust layer for AI, cryptographically verifying human-created content, authentic training datasets and digital provenance on-chain.',
            },
            {
              type: 'callout',
              text: 'Proof of Reality in an AI World.',
            },
          ],
        },
      ],
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    pad(n) {
      return String(n).padStart(2, '0')
    },
    sectionEl(index) {
      const refs = this.$refs['section-' + index]
      return refs && refs[0]
    },
    scrollToSection(index) {
      const el = this.sectionEl(index)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        this.activeSection = index
      }
    },
    handleScroll() {
      let current = 0
      this.sections.forEach((_, index) => {
        const el = this.sectionEl(index)
        if (el && el.getBoundingClientRect().top <= 160) {
          current = index
        }
      })
      this.activeSection = current
    },
  },
}
</script>

<style scoped>
.wp,
.wp-layout,
.wp-content,
.wp-section {
  background-color: transparent !important;
}

.wp-cover {
  padding: 4.5rem 0 3rem;
  background: radial-gradient(
    ellipse 55% 80% at 85% 20%,
    rgba(34, 211, 238, 0.12),
    transparent 70%
  );
}

.wp-eyebrow {
  margin: 0 0 1rem;
  color: var(--color-blue);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  text-transform: uppercase;
}

.wp-eyebrow span {
  margin-right: 0.5rem;
  font-weight: 900;
}

.wp-cover-title {
  margin: 0 0 1.5rem;
  font-size: clamp(2.2rem, 5.5vw, 3.75rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.wp-cover-title > span {
  display: block;
}

.wp-cover-lead {
  max-width: 44rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1.2rem;
  line-height: 1.7;
}

.wp-layout {
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 3.5rem;
  padding: 2rem 0 5rem;
}

/* Table of contents */
.wp-toc {
  position: sticky;
  top: 5.5rem;
  align-self: start;
  max-height: calc(100vh - 7rem);
  overflow-y: auto;
  padding-right: 0.5rem;
}

.wp-toc-title {
  margin: 0 0 1rem;
  color: var(--color-text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.wp-toc ol {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid var(--color-border);
}

.wp-toc li a {
  display: flex;
  gap: 0.6rem;
  padding: 0.45rem 0 0.45rem 1rem;
  margin-left: -1px;
  border-left: 2px solid transparent;
  color: var(--color-text-muted);
  font-size: 0.92rem;
  line-height: 1.35;
  transition: color 0.2s, border-color 0.2s;
}

.wp-toc li a:hover {
  color: var(--color-text);
}

.wp-toc li.active a {
  border-left-color: var(--color-blue);
  color: var(--color-blue);
  font-weight: 600;
}

.wp-toc-num {
  flex: 0 0 auto;
  font-size: 0.75rem;
  opacity: 0.7;
  font-variant-numeric: tabular-nums;
  padding-top: 0.12rem;
}

/* Sections */
.wp-section {
  scroll-margin-top: 5.5rem;
  padding-bottom: 3.5rem;
}

.wp-section + .wp-section {
  padding-top: 3.5rem;
  border-top: 1px solid var(--color-border);
}

.wp-section-num {
  margin: 0 0 0.5rem;
  color: var(--color-blue);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.2em;
}

.wp-section-title {
  margin: 0 0 1.75rem;
  color: var(--color-text);
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.wp-block + .wp-block {
  margin-top: 1.5rem;
}

.wp-p {
  max-width: 44rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1.08rem;
  line-height: 1.8;
}

/* Callout */
.wp-callout {
  max-width: 44rem;
  padding: 1.25rem 1.5rem;
  border-left: 3px solid var(--color-blue);
  border-radius: 0 0.75rem 0.75rem 0;
  background: rgba(34, 211, 238, 0.07);
}

.wp-callout-title {
  margin: 0 0 0.4rem;
  color: var(--color-blue);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.wp-callout-text {
  margin: 0;
  color: var(--color-text);
  font-size: 1.1rem;
  font-weight: 500;
  line-height: 1.65;
}

/* List */
.wp-list {
  max-width: 44rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wp-list li {
  position: relative;
  padding-left: 1.4rem;
  color: var(--color-text-muted);
  font-size: 1.05rem;
  line-height: 1.7;
}

.wp-list li + li {
  margin-top: 0.8rem;
}

.wp-list li::before {
  content: '';
  position: absolute;
  top: 0.65em;
  left: 0;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--color-blue);
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.7);
}

.wp-list strong {
  color: var(--color-text);
  font-weight: 600;
}

/* Cards */
.wp-cards {
  display: grid;
  gap: 1.25rem;
}

.wp-cards-2,
.wp-cards-4 {
  grid-template-columns: repeat(2, 1fr);
}

.wp-cards-3 {
  grid-template-columns: repeat(3, 1fr);
}

.wp-card {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: linear-gradient(
    160deg,
    rgba(14, 24, 41, 0.85),
    rgba(8, 13, 23, 0.85)
  );
  box-shadow: 0 0 32px rgba(34, 211, 238, 0.05);
}

.wp-card-title {
  margin: 0 0 0.6rem;
  color: var(--color-text);
  font-size: 1.15rem;
  font-weight: 700;
}

.wp-card-text {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.98rem;
  line-height: 1.65;
}

/* Steps */
.wp-steps {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

.wp-step {
  position: relative;
  display: flex;
  gap: 1.25rem;
  padding-bottom: 1.75rem;
}

.wp-step:last-child {
  padding-bottom: 0;
}

.wp-step:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 2.4rem;
  bottom: 0.2rem;
  left: 1.1rem;
  width: 1px;
  background: var(--color-border);
}

.wp-step-num {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 2.2rem;
  height: 2.2rem;
  border: 1px solid rgba(34, 211, 238, 0.5);
  border-radius: 50%;
  background: rgba(34, 211, 238, 0.1);
  color: var(--color-blue);
  font-size: 0.95rem;
  font-weight: 700;
}

.wp-step-title {
  margin: 0.2rem 0 0.3rem;
  color: var(--color-text);
  font-size: 1.1rem;
  font-weight: 700;
}

.wp-step-text {
  max-width: 40rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 1rem;
  line-height: 1.65;
}

/* Specs */
.wp-specs {
  max-width: 44rem;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: rgba(11, 18, 32, 0.6);
}

.wp-spec {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0.9rem 1.4rem;
}

.wp-spec + .wp-spec {
  border-top: 1px solid var(--color-border);
}

.wp-spec dt {
  color: var(--color-text-muted);
  font-size: 0.98rem;
}

.wp-spec dd {
  margin: 0;
  color: var(--color-text);
  font-size: 0.98rem;
  font-weight: 600;
  text-align: right;
}

/* Supply split */
.wp-split {
  max-width: 44rem;
}

.wp-split-bar {
  display: flex;
  overflow: hidden;
  height: 2.6rem;
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
}

.wp-split-part {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #05080f;
  font-size: 0.95rem;
  font-weight: 700;
}

.wp-split-bar .wp-split-part-0 {
  background: linear-gradient(135deg, #22d3ee, #3b82f6);
}

.wp-split-bar .wp-split-part-1 {
  background: #7dd3fc;
}

.wp-split-legend {
  display: grid;
  gap: 0.6rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.wp-legend-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  color: var(--color-text);
}

.wp-split-dot {
  display: inline-block;
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
}

.wp-split-legend .wp-split-part-0 {
  background: #22d3ee;
}

.wp-split-legend .wp-split-part-1 {
  background: #7dd3fc;
}

.wp-split-note {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

/* Timeline */
.wp-timeline {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.wp-phase {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: linear-gradient(
    160deg,
    rgba(14, 24, 41, 0.85),
    rgba(8, 13, 23, 0.85)
  );
}

.wp-phase-when {
  margin: 0 0 0.5rem;
  color: var(--color-blue);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.wp-phase-title {
  margin: 0 0 0.8rem;
  color: var(--color-text);
  font-size: 1.1rem;
  font-weight: 700;
}

.wp-phase ul {
  margin: 0;
  padding-left: 1.1rem;
  color: var(--color-text-muted);
  font-size: 0.98rem;
  line-height: 1.65;
}

@media (max-width: 1023px) {
  .wp-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .wp-toc {
    position: static;
    max-height: none;
  }

  .wp-cards-3 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .wp-cover {
    padding: 3rem 0 2rem;
  }

  .wp-cover-lead {
    font-size: 1.05rem;
  }

  .wp-cards-2,
  .wp-cards-4,
  .wp-timeline {
    grid-template-columns: 1fr;
  }

  .wp-spec {
    flex-direction: column;
    gap: 0.2rem;
  }

  .wp-spec dd {
    text-align: left;
  }
}
</style>
