<script setup lang="ts">
import { computed, ref } from 'vue'
import Layout from './components/Layout.vue'
import PokemonSection from './components/PokemonSection.vue'
import { entries, folders } from './data/entries'

// Sidebar: un grupo por carpeta, con sus entradas dentro
const groups = folders.map((f) => ({
  id: f.id,
  label: f.label,
  hint: f.range,
  items: entries
    .filter((e) => e.folder === f.id)
    .map((e) => ({ id: e.id, label: e.name, badge: String(e.sprites) })),
}))

const selected = ref<string>(entries[0]?.id ?? '')
const entry = computed(() => entries.find((e) => e.id === selected.value))
</script>

<template>
  <Layout v-model="selected" :groups="groups" title="Pokédex">
    <template v-if="entry">
      <PokemonSection
        v-if="entry.section"
        :key="entry.id"
        :title="entry.name"
        v-bind="entry.section"
      />

      <section v-else class="empty">
        <h2 class="empty__title">{{ entry.name }}</h2>
        <p class="empty__text">
          {{ entry.sprites }} sprites. Todavía no hay tarjetas cargadas para esta entrada.
        </p>
      </section>
    </template>
  </Layout>
</template>

<style scoped>
.empty {
  text-align: center;
  padding: 48px 0;
}
.empty__title {
  margin: 0;
  font-size: clamp(2.2rem, 4vw + 1rem, 4rem);
  line-height: 1.05;
  font-weight: 800;
  color: var(--red, #e3350d);
}
.empty__text {
  margin: 12px 0 0;
  font-size: 1.15rem;
}
</style>
