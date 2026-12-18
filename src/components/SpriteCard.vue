<script setup lang="ts">
import StatBar from './StatBar.vue'
import { TYPE_COLORS, type PokemonCardData } from './types'

defineProps<{
  pokemon: PokemonCardData
}>()
</script>

<template>
  <article class="card">
    <div class="card__sprite">
      <img :src="pokemon.sprite" :alt="pokemon.name" width="96" height="96" loading="lazy" />
    </div>

    <h3 class="card__name">{{ pokemon.name }}</h3>

    <ul v-if="pokemon.types?.length" class="card__types">
      <li v-for="t in pokemon.types" :key="t">
        <span class="dot" :style="{ background: TYPE_COLORS[t] }" aria-hidden="true"></span>{{ t }}
      </li>
    </ul>

    <div class="card__stats">
      <StatBar
        v-for="s in pokemon.stats"
        :key="s.label"
        :label="s.label"
        :value="s.value"
        :max="s.max"
      />
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  background: var(--white, #fff);
  border: 3px solid var(--ink, #2a2a2a);
  border-radius: 20px;
  box-shadow: 0 6px 0 var(--red, #e3350d);
}
.card__sprite {
  display: grid;
  place-items: center;
  height: 128px;
  border-radius: 14px;
  background:
    linear-gradient(to bottom, var(--red, #e3350d) 0 46%, var(--ink, #2a2a2a) 46% 54%, var(--white, #fff) 54%);
}
.card__sprite img {
  width: 96px;
  height: 96px;
  image-rendering: pixelated;
  filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.25));
}
.card__name {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 800;
  text-transform: capitalize;
}
.card__types {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.card__types li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px 2px 6px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: capitalize;
  background: var(--red-tint, #fdeae5);
  border-radius: 999px;
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--ink, #2a2a2a);
}
.card__stats {
  display: grid;
  gap: 6px;
}
</style>
