<template>
  <div class="app-copyright">
    <v-image
      path="images/logo-mark.png"
      alt="Skaina"
      class="copyright-mark"
    />
    <v-text font="sans" size="1rem">
      <a href="/terms/" class="link">Terms</a>
      <span class="separator">© {{ currentYear }} Skaina.</span>
      <a href="/privacy/" class="link">Privacy</a>
    </v-text>
  </div>
</template>

<script>
export default {
  name: 'AppCopyright',
  computed: {
    currentYear() {
      return new Date().getFullYear()
    },
  },
}
</script>

<style scoped>
.copyright-mark {
  width: 1.5rem !important;
  margin-right: 1rem;
}

.app-copyright {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.5rem;
  background-color: rgba(5, 8, 15, 0.85);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 1rem;
  gap: 0.5rem; /* spacing between links and text */
}

.app-copyright .link {
  color: var(--color-text-muted);
  text-decoration: none;
}

.app-copyright .link:hover {
  color: var(--color-blue);
}

.app-copyright .separator {
  margin: 0 0.25rem;
}
</style>
