<script setup lang="ts">
import LoadSVG from '@/svg/LoadSVG.vue'
import { store, filteredModuleDetails } from '../store'

const displayNames = {
  githubLink: 'View on GitHub',
  submissionDate: 'Submitted On',
  updatedDate: 'Last Updated On',
  installs: 'Installs',
  updates: 'Updates',
  institutions: 'Institutions',
  devProjects: 'Development Projects',
  prodProjects: 'Production Projects',
  totalProjects: 'Total Projects',
} as const satisfies Record<string, string>

type DisplayKey = keyof typeof displayNames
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
        <li v-for="(val, key, i) in filteredModuleDetails" :key="i">
          <a v-if="key === `githubLink`" :href="val as string" target="__blank">{{
            displayNames[key]
          }}</a>
          <span v-else
            ><strong>{{ displayNames[key as DisplayKey] }}:</strong> {{ val }}</span
          >
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
li::marker {
  color: #c00000;
}
</style>
