<script setup lang="ts">
import SpriteCard from './SpriteCard.vue'
import TypeChart from './TypeChart.vue'
import type { HeroSprite, PokemonCardData, TypeCount } from './types'

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    /** Sprites de cabecera (se muestran hasta 2) */
    heroSprites?: HeroSprite[]
    /** Tarjetas de sprite + stats (pensado para 3) */
    pokemon: PokemonCardData[]
    typeDistribution: TypeCount[]
    chartTitle?: string
  }>(),
  { heroSprites: () => [], chartTitle: 'Type distribution' },
)
</script>

<template>
  <section class="section">
    <header class="hero">
      <h2 class="hero__title">{{ title }}</h2>
      <div v-if="$slots.hero || heroSprites.length" class="hero__sprites">
        <slot name="hero">
          <img
            v-for="s in heroSprites.slice(0, 2)"
            :key="s.src"
            :src="s.src"
            :alt="s.alt"
            width="240"
            height="240"
          />
        </slot>
      </div>

      <p v-if="subtitle" class="hero__subtitle">{{ subtitle }}</p>
    </header>

    <div class="cards">
      <SpriteCard v-for="p in pokemon" :key="p.id" :pokemon="p" />
    </div>

    <TypeChart :distribution="typeDistribution" :title="chartTitle" />
  </section>
</template>

<style scoped>
.section {
  display: grid;
  gap: 28px;
}
.hero {
  text-align: center;
}
.hero__sprites {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 8px;
}
.hero__sprites img {
  width: 120px;
  height: 120px;
  image-rendering: pixelated;
  filter: drop-shadow(0 4px 0 rgba(0, 0, 0, 0.2));
}
.hero__title {
  margin: 0;
  font-size: clamp(2.2rem, 4vw + 1rem, 4rem);
  line-height: 1.05;
  font-weight: 800;
  color: var(--red, #e3350d);
}
.hero__subtitle {
  margin: 8px 0 0;
  font-size: 1.15rem;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  padding-bottom: 6px;
}
</style>
