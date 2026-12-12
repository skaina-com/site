<template>
  <header>
    <v-container>
      <v-stack justify="space-between" align="center">
        <div class="brand">
          <NuxtLink to="/">
            <v-image :path="logo" alt="Skaina" class="cursor-pointer logo" />
          </NuxtLink>
          <a
            v-if="badge"
            :href="badge.link"
            target="_blank"
            rel="noopener noreferrer"
            class="header-badge"
          >
            {{ badge.label }}
          </a>
        </div>
        <nav class="header-menu" :class="{ show }">
          <template v-for="item in menuItems">
            <a
              v-if="item.external"
              :key="item.name"
              :href="item.link"
              target="_blank"
              class="header-menu-item"
              @click="closeMenu"
            >
              <v-text :weight="600" font="sans" color="primary">{{
                item.name
              }}</v-text>
            </a>
            <NuxtLink
              v-else
              :key="item.name"
              :to="item.link"
              class="header-menu-item"
              :class="{
                'active-link':
                  (!item.external && item.link === `/${currentLocation}/`) ||
                  (item.link === '/' && currentLocation === 'index'),
              }"
              @click.native="closeMenu"
            >
              <v-text :weight="600" font="sans" color="primary">{{
                item.name
              }}</v-text>
            </NuxtLink>
          </template>
          <a
            v-if="cta"
            :href="cta.link"
            class="cta-button-container"
            target="_blank"
          >
            <v-button
              :label="cta.label"
              label-transform="uppercase"
              :show="show"
              class="cta-button"
            />
          </a>
        </nav>
        <v-image
          :path="`icons/${icon}.svg`"
          class="cursor-pointer laptop-remove menu-icon"
          :class="{ show }"
          @click="showClicked"
        />
      </v-stack>
    </v-container>
  </header>
</template>

<script>
export default {
  name: 'VHeader',
  props: {
    logo: {
      type: String,
      default: null,
    },
    menuItems: {
      type: Array,
      default() {
        return []
      },
    },
    cta: {
      type: Object,
      default: null,
    },
    badge: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      icon: 'menu',
      show: false,
    }
  },
  computed: {
    currentLocation() {
      return this.$nuxt.$route.name
    },
  },
  methods: {
    showClicked(ev) {
      this.show = !this.show
      setTimeout(() => {
        this.icon = this.show ? 'close' : 'menu'
      }, 200)
    },
    closeMenu() {
      this.show = false
      setTimeout(() => {
        this.icon = 'menu'
      }, 200)
    },
    onCTAClick() {
      this.closeMenu()
      if (this.cta?.action?.call) {
        this.cta.action.call()
      }
    },
  },
}
</script>

<style lang="postcss" scoped>
@import url('./media-query-helper.css');

header {
  padding: 0.7rem 0;
  z-index: 10000;
  position: relative;
}

.brand {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.logo {
  width: 9.5rem !important;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 1.1rem;
  border: 1.5px solid #22d3ee;
  border-radius: 999px;
  background: rgba(5, 8, 15, 0.7);
  color: #22d3ee;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  box-shadow: 0 0 16px rgba(34, 211, 238, 0.35), inset 0 0 12px rgba(34, 211, 238, 0.12);
  transition: box-shadow 0.25s, transform 0.25s;
}

.header-badge:hover {
  box-shadow: 0 0 24px rgba(34, 211, 238, 0.55), inset 0 0 14px rgba(34, 211, 238, 0.2);
  transform: translateY(-1px);
}

@media (--viewport-small) {
  .brand {
    gap: 0.6rem;
  }

  .logo {
    width: 7rem !important;
  }

  .header-badge {
    padding: 0.3rem 0.6rem;
    font-size: 0.58rem;
  }
}

.header-menu-item {
  color: #fff;
  text-decoration: none;
  padding: 0.75rem;
  cursor: pointer;
  white-space: nowrap;
}

.header-menu-item:hover {
  opacity: 1;
}

.header-menu-item:active {
  transform: scale(0.98);
}

.active-link > span {
  color: #22d3ee;
}

.header-menu-item:hover > span {
  color: #22d3ee;
}

.cta-button-container {
  text-decoration: none;
}

.cta-button {
  height: 3rem;
  width: 12rem;
  padding: 0;
  font-size: 1rem;
}

.header-menu > * + * {
  margin-left: 1vw;
}

@media (--viewport-medium) {
  .header-menu {
    position: absolute;
    max-height: 0;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background-color: rgba(5, 8, 15, 0.97);
    border-bottom: 1px solid rgba(34, 211, 238, 0.18);
    text-align: center;
    transition: max-height 0.4s, padding 0.6s;
    padding: 0;
    box-shadow: 0 10px 27px rgba(0, 0, 0, 0.5);
    z-index: 10000;
    overflow: hidden;
  }
  .header-menu > *:not(.cta-button) {
    display: block;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }
  .header-menu.show {
    max-height: 100vh;
    padding: 1rem;
  }
  .menu-icon {
    transition: transform 0.4s;
    width: 1.5rem;
  }
  .menu-icon.show {
    transform: rotate(-180deg);
  }
}
</style>
