<script setup lang="ts">
import { computed } from 'vue'
import { TYPE_COLORS, type TypeCount } from './types'

const props = withDefaults(
  defineProps<{
    distribution: TypeCount[]
    title?: string
  }>(),
  { title: 'Type distribution' },
)

const rows = computed(() => {
  const sorted = [...props.distribution].sort((a, b) => b.count - a.count)
  const max = sorted[0]?.count ?? 1
  return sorted.map((r) => ({
    ...r,
    percent: max > 0 ? (r.count / max) * 100 : 0,
    color: TYPE_COLORS[r.type],
  }))
})
</script>

<template>
  <section class="chart" aria-labelledby="type-chart-title">
    <h3 id="type-chart-title" class="chart__title">{{ title }}</h3>
    <p v-if="!rows.length" class="chart__empty">No type data to show.</p>
    <ul v-else class="chart__rows">
      <li v-for="r in rows" :key="r.type" class="row">
        <span class="row__label">{{ r.type }}</span>
        <div class="row__track">
          <div class="row__fill" :style="{ width: r.percent + '%', background: r.color }"></div>
        </div>
        <span class="row__count">{{ r.count }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.chart {
  padding: 16px 20px;
  background: var(--white, #fff);
  border: 3px solid var(--ink, #2a2a2a);
  border-radius: 20px;
}
.chart__title {
  margin: 0 0 12px;
  font-size: 1.3rem;
  font-weight: 800;
}
.chart__empty {
  margin: 0;
}
.chart__rows {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.row {
  display: grid;
  grid-template-columns: 5.5rem 1fr 2rem;
  align-items: center;
  gap: 10px;
}
.row__label {
  font-weight: 600;
  text-transform: capitalize;
}
.row__track {
  height: 16px;
  background: var(--red-tint, #fdeae5);
  border-radius: 999px;
  overflow: hidden;
}
.row__fill {
  height: 100%;
  min-width: 6px;
  border: 2px solid var(--ink, #2a2a2a);
  border-radius: 999px;
  box-sizing: border-box;
}
.row__count {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
</style>
