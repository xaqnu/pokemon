<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    value: number
    max?: number
  }>(),
  { max: 255 },
)

const percent = computed<number>(() =>
  Math.min(100, Math.max(0, (props.value / props.max) * 100)),
)
</script>

<template>
  <div class="stat">
    <span class="stat__label">{{ label }}</span>
    <span class="stat__value">{{ value }}</span>
    <div
      class="stat__track"
      role="progressbar"
      :aria-label="label"
      aria-valuemin="0"
      :aria-valuemax="max"
      :aria-valuenow="value"
    >
      <div class="stat__fill" :style="{ width: percent + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.stat {
  display: grid;
  grid-template-columns: 4.5rem 2.5rem 1fr;
  align-items: center;
  gap: 8px;
  font-size: 0.95rem;
}
.stat__label {
  font-weight: 600;
}
.stat__value {
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.stat__track {
  height: 10px;
  background: var(--red-tint, #fdeae5);
  border: 2px solid var(--ink, #2a2a2a);
  border-radius: 999px;
  overflow: hidden;
}
.stat__fill {
  height: 100%;
  background: var(--red, #e3350d);
}
</style>
