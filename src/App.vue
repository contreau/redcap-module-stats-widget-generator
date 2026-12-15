<script setup lang="ts">
import ModuleList from './components/ModuleList.vue'
import StatsDisplay from './components/StatsDisplay.vue'
import CheckboxFilter from './components/CheckboxFilter.vue'
import redcapSVG from './svg/redcapSVG.vue'
</script>

<template>
  <header>
    <redcapSVG />
    <h1>Export Module Stats - REDCap</h1>
  </header>

  <main>
    <aside>
      <ModuleList />
      <div class="grid-row">
        <CheckboxFilter />
        <StatsDisplay />
      </div>
    </aside>
  </main>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-block: 1rem;
}

h1 {
  font-weight: 500;
}

aside {
  border-right: 2px groove ButtonFace;
}

main {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.grid-row {
  display: grid;
  grid-template-columns: 45% 55%;
  margin-top: 2rem;
}
</style>
