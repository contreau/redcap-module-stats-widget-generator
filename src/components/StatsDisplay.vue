<script setup lang="ts">
import SquareLoadSVG from '@/svg/SquareLoadSVG.vue'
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
      <div v-else>
        <span>Awaiting Selected Module...</span>
      </div>
    </h2>
    <div>
      <div
        v-if="
          (store.retrievingSelectedDetails && store.moduleIsSelected) || !store.moduleIsSelected
        "
        id="loading-svg-wrap"
      >
        <SquareLoadSVG width="35px" height="35px" />
      </div>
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
h2 {
  text-wrap: balance;
  font-weight: 600;
  text-align: center;
  padding-inline: 0.5em;
}
li::marker {
  color: #c00000;
}
div#loading-svg-wrap {
  align-content: center;
  text-align: center;
  padding-block: 3em;
}
</style>
