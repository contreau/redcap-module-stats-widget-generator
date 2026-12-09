<script setup lang="ts">
import LoadSVG from '@/svg/LoadSVG.vue'
import { store } from '../store'
</script>

<template>
  <section>
    <h2>
      <span v-if="store.moduleIsSelected">{{ store.selectedModule.moduleTitle }}</span>
      <span v-else>Loading Module...</span>
    </h2>
    <div>
      <p v-if="store.retrievingSelectedDetails && store.moduleIsSelected">
        <LoadSVG width="30px" height="30px" />
      </p>
      <ul v-if="!store.retrievingSelectedDetails && store.moduleIsSelected">
        <li>All-time Installs: {{ store.selectedModule.moduleDetails.installs }}</li>
        <li>Institutions: {{ store.selectedModule.moduleDetails.institutions }}</li>
        <li>Updates: {{ store.selectedModule.moduleDetails.updates }}</li>
        <li>Development Projects: {{ store.selectedModule.moduleDetails.devProjects }}</li>
        <li>Production Projects: {{ store.selectedModule.moduleDetails.prodProjects }}</li>
        <li>Total Projects: {{ store.selectedModule.moduleDetails.totalProjects }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped></style>
