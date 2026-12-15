<script setup lang="ts">
import { onMounted } from 'vue'
import { type ModuleDetails } from '@/types/globalTypes.ts'
import { store } from '../store'
import SquareLoadSVG from '@/svg/SquareLoadSVG.vue'

// Component Mount
onMounted(async () => {
  await store.getModuleDetails()
  const firstModule = store.allModules[0]
  if (firstModule) {
    retrieveSelectedModuleStats(firstModule.moduleDetails)
    store.setSelectedModule(firstModule)
    store.setModuleIsSelected(true)
  }
})

function formatDate(isoDate: string, locale?: string): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(isoDate))
}

async function retrieveSelectedModuleStats(moduleDetails: ModuleDetails) {
  try {
    store.setRetrievingSelectedDetails(true)
    const res = await fetch(
      `https://redcap.vumc.org/consortium/modules/stats-single.php?module_name=${moduleDetails.moduleName}`,
    )
    if (res.status !== 200) {
      throw new Error('Unable to retrieve module information at this time.')
    }
    const html = await res.text()
    const moduleHTML = new DOMParser().parseFromString(html, 'text/html')

    const submissionDate =
      moduleDetails.submissionDate !== ''
        ? formatDate(moduleDetails.submissionDate)
        : moduleDetails.submissionDate

    const updatedDate =
      moduleDetails.updatedDate !== ''
        ? formatDate(moduleDetails.updatedDate)
        : moduleDetails.updatedDate

    const moduleStats: ModuleDetails = {
      moduleName: moduleDetails.moduleName,
      githubLink: moduleDetails.githubLink,
      submissionDate: submissionDate,
      updatedDate: updatedDate,
      installs: 0,
      updates: 0,
      institutions: 0,
      devProjects: 0,
      prodProjects: 0,
      totalProjects: 0,
    }

    moduleHTML
      .querySelectorAll<HTMLElement>('tr.indent-1:not(tr.version-header) td')
      .forEach((td, i) => {
        switch (i) {
          // acceptable indices: 0, 1, 2, 3, 4 (if 3 or 4, add value to totalProjects)
          case 0:
            moduleStats.installs = parseInt(td.textContent) || 0 // handles NaN
            break
          case 1:
            moduleStats.updates = parseInt(td.textContent) || 0
            break
          case 2:
            moduleStats.institutions = parseInt(td.textContent) || 0
            break
          case 3:
            moduleStats.devProjects = parseInt(td.textContent) || 0
            moduleStats.totalProjects += parseInt(td.textContent) || 0
            break
          case 4:
            moduleStats.prodProjects = parseInt(td.textContent) || 0
            moduleStats.totalProjects += parseInt(td.textContent) || 0
            break
        }
      })

    Object.entries(moduleStats).map((entries) => {
      const key: string = entries[0]
      const val: number = entries[1] as number
      moduleStats[key] = val.toLocaleString(navigator.language || 'en-US')
    })

    // Render Results

    store.setSelectedModuleDetails(moduleStats)
    store.setRetrievingSelectedDetails(false)
  } catch (e) {
    console.error(e)
  }
}
</script>

<template>
  <div id="module-select">
    <!-- Loading Overlay -->
    <div v-if="!store.moduleIsSelected" class="loading-cover native-border">
      <p id="retrieval-message">Retrieving Latest External Modules...</p>
      <SquareLoadSVG width="35px" height="35px" />
    </div>
    <!-- End Loading Overlay -->

    <select
      size="4"
      v-model="store.selectedModule"
      name="Module Select"
      class="native-border"
      id="module-select"
      @change="retrieveSelectedModuleStats(store.selectedModule.moduleDetails)"
    >
      <option
        v-for="module in store.allModules"
        :key="module.moduleDetails.moduleName"
        :value="module"
      >
        {{ module.moduleTitle }}
      </option>
    </select>
  </div>
</template>

<style scoped>
div#module-select {
  --select-height: 285px;
  position: relative;
  min-height: var(--select-height);
  min-width: 620px;
  max-width: fit-content;
}

div.loading-cover {
  content: '';
  position: absolute;
  background-color: #dcdcdc;
  max-height: var(--select-height);
  inset: 0;
  text-align: center;
  align-content: center;

  p {
    font-size: 1.35rem;
    font-weight: 600;
  }
}

select {
  font-family: system-ui;
  font-size: 1.25rem;
  font-weight: 500;
  min-width: 620px;
  min-height: var(--select-height);
  color: #000000;
  cursor: pointer;
  padding: 0;
  overflow-y: scroll;
}

select::-moz-focus-inner,
option::-moz-focus-inner {
  outline: 0;
}

option,
option:disabled,
option:checked {
  border: solid transparent;
}

option {
  padding-block: 1em;
  background-color: #dcdcdc;
  font-weight: 350;
}

option:hover,
option:focus-visible {
  background-color: #ffffff;
}

option:checked {
  background: linear-gradient(#ffffff, #ffffff);
  -webkit-text-fill-color: #000000 !important;
  background-color: #ffffff;
}
</style>
