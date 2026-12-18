<script setup lang="ts">
import { useId } from 'vue'

defineProps<{
  title: string
  badge?: string
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle'): void
}>()

const uid = useId()
</script>

<template>
  <div class="acc" :class="{ 'acc--open': open }">
    <h3 class="acc__heading">
      <button
        :id="`${uid}-head`"
        type="button"
        class="acc__head"
        :aria-expanded="open"
        :aria-controls="`${uid}-panel`"
        @click="emit('toggle')"
      >
        <span class="acc__title">{{ title }}</span>
        <span v-if="badge" class="acc__badge">{{ badge }}</span>
        <span class="acc__chev" aria-hidden="true"></span>
      </button>
    </h3>

    <div
      :id="`${uid}-panel`"
      class="acc__panel"
      role="region"
      :aria-labelledby="`${uid}-head`"
      :inert="open ? undefined : true"
    >
      <div class="acc__clip">
        <div class="acc__body"><slot /></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.acc {
  background: var(--white, #fff);
  border: 3px solid var(--ink, #2a2a2a);
  border-radius: 16px;
  overflow: hidden;
}
.acc__heading {
  margin: 0;
}
.acc__head {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  font: inherit;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--ink, #2a2a2a);
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.acc__head:hover {
  background: var(--red-tint, #fdeae5);
}
.acc__head:focus-visible {
  outline: 3px solid var(--ink, #2a2a2a);
  outline-offset: -6px;
}
.acc--open .acc__head,
.acc--open .acc__head:hover {
  background: var(--red, #e3350d);
  color: var(--white, #fff);
}
.acc__title {
  flex: 1;
  min-width: 0;
}
.acc__badge {
  flex: none;
  padding: 2px 12px;
  font-size: 0.95rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--red, #e3350d);
  background: var(--white, #fff);
  border: 2px solid var(--red, #e3350d);
  border-radius: 999px;
}
.acc--open .acc__badge {
  border-color: var(--ink, #2a2a2a);
  color: var(--ink, #2a2a2a);
}
.acc__chev {
  flex: none;
  width: 10px;
  height: 10px;
  margin: 0 4px 3px 0;
  border-right: 3px solid currentColor;
  border-bottom: 3px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.2s;
}
.acc--open .acc__chev {
  transform: rotate(-135deg) translate(-2px, -2px);
}

/* Altura animada sin conocer el alto del contenido */
.acc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}
.acc--open .acc__panel {
  grid-template-rows: 1fr;
}
.acc__clip {
  min-height: 0;
  overflow: hidden;
}
.acc__body {
  padding: 16px;
  border-top: 3px solid var(--ink, #2a2a2a);
}

@media (prefers-reduced-motion: reduce) {
  .acc__panel,
  .acc__chev,
  .acc__head {
    transition: none;
  }
}
</style>
