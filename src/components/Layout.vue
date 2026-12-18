<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface SidebarItem {
  id: string
  label: string
  /** Texto corto a la derecha, p. ej. "199" */
  badge?: string
}

export interface SidebarGroup {
  id: string
  label: string
  /** Texto secundario bajo el nombre del grupo, p. ej. "100+ sprites" */
  hint?: string
  items: SidebarItem[]
}

const props = withDefaults(
  defineProps<{
    title?: string
    groups: SidebarGroup[]
    /** Id del ítem seleccionado */
    modelValue?: string
  }>(),
  { title: 'Pokédex', modelValue: '' },
)

const emit = defineEmits<{
  (e: 'update:modelValue', id: string): void
}>()

const drawer = ref<boolean>(false)

// El cajón y el sidebar se colocan según la altura REAL del header,
// no según un número fijo: si el header cambia, el cajón se adapta.
const layoutEl = ref<HTMLElement | null>(null)
const navEl = ref<HTMLElement | null>(null)
let navObserver: ResizeObserver | null = null

function syncNavHeight(): void {
  if (layoutEl.value && navEl.value) {
    layoutEl.value.style.setProperty('--nav-h', `${navEl.value.offsetHeight}px`)
  }
}
const openGroup = ref<string | null>(null)

function groupOf(itemId: string): string | null {
  return props.groups.find((g) => g.items.some((i) => i.id === itemId))?.id ?? null
}

// Acordeón: un solo grupo abierto a la vez
function toggleGroup(id: string): void {
  openGroup.value = openGroup.value === id ? null : id
}

function select(id: string): void {
  emit('update:modelValue', id)
  drawer.value = false
}

// Abre el grupo del ítem seleccionado (al cargar y si cambia desde fuera)
watch(
  () => props.modelValue,
  (id) => {
    const g = groupOf(id)
    if (g) openGroup.value = g
  },
  { immediate: true },
)

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') drawer.value = false
}

// Con el cajón abierto, la página de fondo no hace scroll
watch(drawer, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

// Si se ensancha la ventana, el cajón se cierra solo
const desktop = window.matchMedia('(min-width: 761px)')
function onBreakpoint(e: MediaQueryListEvent): void {
  if (e.matches) drawer.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
  syncNavHeight()
  if (navEl.value) {
    navObserver = new ResizeObserver(syncNavHeight)
    navObserver.observe(navEl.value)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  desktop.removeEventListener('change', onBreakpoint)
  navObserver?.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <div ref="layoutEl" class="main-layout">
    <header ref="navEl" class="nav">
      <button
        class="nav__burger"
        type="button"
        aria-label="Toggle menu"
        aria-controls="sidebar"
        :aria-expanded="drawer"
        @click="drawer = !drawer"
      >
        <span></span><span></span><span></span>
      </button>
      <span class="ball" aria-hidden="true"></span>
      <h1 class="nav__title">{{ props.title }}</h1>
      <div class="nav__actions"><slot name="navbar-actions" /></div>
    </header>

    <div class="body">
      <aside id="sidebar" class="side" :class="{ 'side--open': drawer }">
        <nav aria-label="Main">
          <div
            v-for="g in props.groups"
            :key="g.id"
            class="group"
            :class="{ 'group--open': openGroup === g.id }"
          >
            <h2 class="group__heading">
              <button
                type="button"
                class="group__head"
                :aria-expanded="openGroup === g.id"
                :aria-controls="`grp-${g.id}`"
                @click="toggleGroup(g.id)"
              >
                <span class="group__text">
                  <span class="group__label">{{ g.label }}</span>
                  <span v-if="g.hint" class="group__hint">{{ g.hint }}</span>
                </span>
                <span class="group__count">{{ g.items.length }}</span>
                <span class="group__chev" aria-hidden="true"></span>
              </button>
            </h2>

            <div
              :id="`grp-${g.id}`"
              class="group__panel"
              :inert="openGroup === g.id ? undefined : true"
            >
              <div class="group__clip">
                <ul class="group__list">
                  <li v-for="item in g.items" :key="item.id">
                    <button
                      type="button"
                      class="item"
                      :class="{ 'item--active': item.id === props.modelValue }"
                      :aria-current="item.id === props.modelValue ? 'page' : undefined"
                      @click="select(item.id)"
                    >
                      <span class="item__label">{{ item.label }}</span>
                      <span v-if="item.badge" class="item__badge">{{ item.badge }}</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>
        <div class="side__foot"><slot name="sidebar-footer" /></div>
      </aside>
      <div v-if="drawer" class="scrim" @click="drawer = false"></div>

      <main class="content">
        <div class="content__inner"><slot /></div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.main-layout {
  --red: #e3350d;
  --red-dark: #b72508;
  --red-tint: #fdeae5;
  --white: #ffffff;
  --ink: #2a2a2a;
  --nav-h: 64px;
  --side-w: 300px;
  /* Ancho máximo del contenido. none = ocupa todo el ancho disponible */
  --content-max: none;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* Se ancla a la ventana, no al contenedor padre (#app): así ningún estilo
     de un ancestro puede encogerlo ni centrarlo. */
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  font-family: 'Baloo 2', 'Trebuchet MS', 'Segoe UI', sans-serif;
  color: var(--ink);
  background: var(--white);
}

/* Navbar */
.nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  padding: 0 20px;
  box-sizing: border-box;
  background: var(--red);
  color: var(--white);
  border-bottom: 6px solid var(--ink);
}
.nav__title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 0.02em;
}
.nav__actions {
  margin-left: auto;
  flex: none;
  display: flex;
  gap: 8px;
}
.ball {
  width: 36px;
  height: 36px;
  flex: none;
  box-sizing: border-box;
  border-radius: 50%;
  border: 3px solid var(--ink);
  background:
    radial-gradient(circle at center, var(--white) 0 17%, var(--ink) 18% 28%, transparent 29%),
    linear-gradient(to bottom, var(--red) 0 44%, var(--ink) 44% 56%, var(--white) 56%);
}
.nav__burger {
  display: none;
  flex: none;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: transparent;
  border: 0;
  cursor: pointer;
}
.nav__burger span {
  width: 22px;
  height: 3px;
  background: var(--white);
  border-radius: 2px;
}
.nav__burger:focus-visible {
  outline: 3px solid var(--white);
  outline-offset: 2px;
}

.body {
  display: flex;
  flex: 1;
  width: 100%;
  min-height: 0;
}

/* Sidebar */
.side {
  position: sticky;
  top: var(--nav-h);
  align-self: flex-start;
  width: var(--side-w);
  height: calc(100vh - var(--nav-h));
  height: calc(100dvh - var(--nav-h));
  flex: none;
  display: flex;
  flex-direction: column;
  padding: 16px 12px;
  box-sizing: border-box;
  overflow-y: auto;
  background: var(--white);
  border-right: 4px solid var(--red);
}
.side nav {
  display: grid;
  gap: 10px;
}
.side__foot {
  margin-top: auto;
  padding-top: 16px;
}

/* Grupos (acordeón) */
.group {
  border: 3px solid var(--ink);
  border-radius: 16px;
  overflow: hidden;
  background: var(--white);
}
.group__heading {
  margin: 0;
}
.group__head {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  font: inherit;
  color: var(--ink);
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.group__head:hover {
  background: var(--red-tint);
}
.group__head:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: -6px;
}
.group--open .group__head,
.group--open .group__head:hover {
  background: var(--red);
  color: var(--white);
}
.group__text {
  flex: 1;
  display: grid;
  min-width: 0;
}
.group__label {
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.1;
}
.group__hint {
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0.85;
}
.group__count {
  flex: none;
  min-width: 1.8rem;
  padding: 0 8px;
  text-align: center;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--red);
  background: var(--white);
  border: 2px solid var(--red);
  border-radius: 999px;
}
.group--open .group__count {
  border-color: var(--ink);
  color: var(--ink);
}
.group__chev {
  flex: none;
  width: 9px;
  height: 9px;
  margin: 0 3px 3px 0;
  border-right: 3px solid currentColor;
  border-bottom: 3px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.2s;
}
.group--open .group__chev {
  transform: rotate(-135deg) translate(-2px, -2px);
}

/* Altura animada sin conocer el alto del contenido */
.group__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s ease;
}
.group--open .group__panel {
  grid-template-rows: 1fr;
}
.group__clip {
  min-height: 0;
  overflow: hidden;
}
.group__list {
  list-style: none;
  margin: 0;
  padding: 8px;
  display: grid;
  gap: 4px;
  border-top: 3px solid var(--ink);
}

/* Entradas */
.item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 10px;
  font: inherit;
  font-weight: 600;
  color: var(--ink);
  text-align: left;
  background: transparent;
  border: 2px solid transparent;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s;
}
.item:hover {
  background: var(--red-tint);
}
.item:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 1px;
}
.item--active,
.item--active:hover {
  background: var(--red);
  color: var(--white);
  border-color: var(--red-dark);
}
.item__label {
  flex: 1;
  min-width: 0;
  line-height: 1.2;
}
.item__badge {
  flex: none;
  padding: 0 8px;
  font-size: 0.9rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: var(--red-tint);
  color: var(--ink);
  border-radius: 999px;
}
.item--active .item__badge {
  background: var(--white);
  color: var(--red);
}

/* Contenido */
.content {
  flex: 1 1 0;
  width: 100%;
  min-width: 0;
  padding: 24px;
  box-sizing: border-box;
  background:
    radial-gradient(circle at 100% 100%, var(--red-tint) 0 180px, transparent 181px),
    var(--white);
}
.content__inner {
  width: 100%;
  max-width: var(--content-max);
  margin: 0 auto;
}

.scrim {
  display: none;
}

/* Móvil: el sidebar pasa a ser un cajón */
@media (max-width: 760px) {
  .nav__burger {
    display: flex;
  }
  .side {
    position: fixed;
    top: var(--nav-h);
    bottom: 0;
    left: 0;
    z-index: 25;
    height: auto;
    width: min(var(--side-w), 88vw);
    visibility: hidden;
    transform: translateX(-100%);
    transition: transform 0.2s ease, visibility 0s linear 0.2s;
  }
  .side--open {
    visibility: visible;
    transform: translateX(0);
    box-shadow: 4px 0 0 rgba(0, 0, 0, 0.15);
    transition: transform 0.2s ease, visibility 0s;
  }
  .scrim {
    display: block;
    position: fixed;
    inset: var(--nav-h) 0 0 0;
    z-index: 20;
    background: rgba(0, 0, 0, 0.35);
  }
  .content {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .side,
  .item,
  .group__head,
  .group__panel,
  .group__chev {
    transition: none;
  }
}
</style>

<!-- Global (sin scoped): la app ocupa siempre todo el ancho de la ventana.
     Los selectores son más específicos que los de main.css / style.css a propósito,
     para ganar sin depender del orden en que se cargan. -->
<style>
html,
html body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-width: 0;
  max-width: none;
  display: block;
  place-items: initial;
}
html body #app {
  margin: 0;
  padding: 0;
  width: 100%;
  max-width: none;
  display: block;
  grid-template-columns: none;
  text-align: left;
}
html body #app > .main-layout {
  width: 100%;
  max-width: none;
}
</style>
