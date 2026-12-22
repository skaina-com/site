<template>
  <header class="app-header">
    <v-header
      logo="images/logo-neon.png"
      :menu-items="menuItems"
      :badge="badge"
    />
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  data() {
    return {
      badge: {
        label: 'Testnet live Q1 2027',
        link: 'https://testnet.skaina.com',
      },
      headerCta: {
        label: 'Start Building',
        link: process.env.skainaDashboardUrl,
      },
      menuItems: [
        {
          name: 'About',
          link: '/about/',
        },
        // {
        //   name: 'Contact',
        //   link: '/contact/',
        // },
        {
          name: 'Github',
          link: 'https://github.com/skaina-com',
          external: true,
        },
        {
          name: 'X.com',
          link: 'https://x.com/xSkaina',
          external: true,
        },
      ],
    }
  },
}
</script>

<style>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  color: var(--color-text);
  background-color: rgba(5, 8, 15, 0.72);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border);
}
</style>
