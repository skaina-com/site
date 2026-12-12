<template>
  <div id="layout-root">
    <AppLegalConsent />

    <AppHeader />

    <main class="main-content">
      <Nuxt />
    </main>

    <AppCopyright />
  </div>
</template>

<script>
import AppHeader from '@/components/AppHeader.vue'
import AppCopyright from '@/components/AppCopyright.vue'
import AppLegalConsent from '@/components/AppLegalConsent.vue'

export default {
  components: {
    AppHeader,
    AppCopyright,
    AppLegalConsent
  }
}
</script>

<style>
#layout-root {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* make page fill the viewport */
}

.main-content {
  flex: 1; /* take remaining space between header/banner and copyright */
}
</style>
