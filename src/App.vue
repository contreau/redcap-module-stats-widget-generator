<script setup lang="ts">
import ModuleList from './components/ModuleList.vue'
import StatsDisplay from './components/StatsDisplay.vue'
import CheckboxFilter from './components/CheckboxFilter.vue'
import StatsSVG from './svg/StatsSVG.vue'
</script>

<template>
  <header>
    <StatsSVG />
    <h1>Export Module Stats - REDCap</h1>
  </header>

  <main>
    <aside>
      <ModuleList />
    </aside>
    <StatsDisplay />
  </main>
  <CheckboxFilter />
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-block: 1rem;
}

main {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
</style>
