<script setup lang="ts">
import { store } from '@/store'
import { ref } from 'vue'

interface DisplayItem {
  id: string
  displayName: string
}

const displayItems = ref<DisplayItem[]>([
  { id: 'githubLink', displayName: 'GitHub Link' },
  { id: 'submissionDate', displayName: 'Submission Date' },
  { id: 'updatedDate', displayName: 'Updated Date' },
  { id: 'installs', displayName: 'Installs' },
  { id: 'updates', displayName: 'Updates' },
  { id: 'institutions', displayName: 'Institutions' },
  { id: 'devProjects', displayName: 'Development Projects' },
  { id: 'prodProjects', displayName: 'Production Projects' },
  { id: 'totalProjects', displayName: 'Total Projects' },
])
</script>

<template>
  <fieldset>
    <legend>Filter Display Items</legend>
    <div v-for="item in displayItems" :key="item.id">
      <input type="checkbox" :id="item.id" :value="item.id" v-model="store.filteredDisplayItems" />
      <label :for="item.id">{{ item.displayName }}</label>
    </div>
    <button @click="store.restoreFilteredDisplayItems">Restore All</button>
    <button>Reorder Items</button>
  </fieldset>
</template>

<style scoped>
fieldset {
  legend {
    font-size: 1.2rem;
    font-weight: 600;
    margin: 0 auto;
  }
}

input[type='checkbox'] + label {
  cursor: pointer;
  padding-left: 0.5em;
  font-weight: 500;
}

button {
  display: block;
  width: 100%;
  margin-top: 1rem;
  cursor: pointer;
}
</style>
