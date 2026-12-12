<template>
  <button
    v-if="type === 'button'"
    class="font-serif cursor-pointer"
    :data-variant="variant"
    :disabled="disabled"
    :aria-disabled="disabled"
    :aria-label="label"
    v-bind="$attrs"
    :style="styles"
    @click.stop="handleClick"
  >
    {{ label }}
  </button>
  <a
    v-else
    class="font-serif cursor-pointer"
    :disabled="disabled"
    :aria-label="label"
    :aria-disabled="disabled"
    v-bind="$attrs"
    :style="styles"
    @click.stop="handleClick"
  >
    {{ label }}
  </a>
</template>

<script>
export default {
  name: 'VButton',
  props: {
    label: {
      type: String,
      default: null,
    },
    action: {
      type: Function,
      default() {
        return 0
      },
    },
    disabled: Boolean,
    type: {
      type: String,
      default: 'button',
      validator: (value) => ['button', 'link'].includes(value),
    },
    labelTransform: {
      type: String,
      default: null,
      validator: (value) =>
        ['uppercase', 'lowercase', 'capitalize'].includes(value),
    },
    labelSize: {
      type: String,
      default: null,
    },
    labelWeight: {
      type: Number,
      default: null,
    },
    variant: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'outline'].includes(value),
    },
  },
  data() {
    return {
      styles: {},
    }
  },
  created() {
    if (this.labelTransform) {
      this.styles['text-transform'] = this.labelTransform
    }
    if (this.labelSize) {
      this.styles['font-size'] = this.labelSize
    }
    if (this.labelWeight) {
      this.styles['font-weight'] = this.labelWeight
    }
  },
  methods: {
    handleClick(ev) {
      if (!this.disabled && 'call' in this.action) {
        this.action.call()
      } else {
        this.$emit('click', ev)
      }
    },
  },
}
</script>

<style lang="css" scoped>
@import url('./media-query-helper.css');

button,
a {
  position: relative;
  font-size: 1.1rem;
  font-weight: 600;
  width: 14rem;
  height: 3.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  text-align: center;
  border-radius: 10px;
  background: none;
  white-space: nowrap;
  opacity: 1;
  transition: filter 0.25s, transform 0.25s, box-shadow 0.25s;

  @media (--viewport-medium) {
    font-size: 0.875rem;
    width: 8.4rem;
    height: 2.5rem;
    border-radius: 5px;
  }
}

button:disabled {
  color: var(--color-grey);
  cursor: not-allowed;
}

/* Primary Button Styles */
button[data-variant='primary'] {
  color: #05080f;
  font-size: 1.2rem;
  border: 2px solid transparent;
  background: linear-gradient(135deg, #22d3ee 0%, #3b82f6 100%);
  box-shadow: 0 0 24px rgba(34, 211, 238, 0.35);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  cursor: pointer;
}
button[data-variant='primary']:disabled {
  background: linear-gradient(180deg, #2b2b2b -4.5%, #4e4e4e 100.1%);
  box-shadow: none;
}

/* Outline Button Styles */
button[data-variant='outline'] {
  color: #22d3ee;
  font-size: 1.2rem;
  border: 2px solid #22d3ee;
  background-color: rgba(34, 211, 238, 0.06);
  box-shadow: 0 0 16px rgba(34, 211, 238, 0.2), inset 0 0 16px rgba(34, 211, 238, 0.08);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  cursor: pointer;
}

button[data-variant='outline']::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 10px;
  border: 3px solid transparent;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: destination-out;
  mask-composite: exclude;

  @media (--viewport-medium) {
    border-radius: 5px;

  }
}

/* Link styles */
a {
  padding: 0;
  color: var(--color-white);
  min-width: 0;
  text-decoration: none;
}
a:not([disabled='true']):active {
  transform: scale(0.99);
}
a[disabled='true'] {
  cursor: not-allowed;
  color: #8d8d8d;
}

/* Hover styles */
button:hover:not(:disabled),
a:not([disabled='true']):hover {
  opacity: 1;
  filter: brightness(1.15);
  transform: translateY(-1px);
}
</style>
