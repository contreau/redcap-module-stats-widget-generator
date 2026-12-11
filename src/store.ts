import { reactive, computed } from 'vue'
import { type ModuleDetails } from './types/globalTypes'

interface Module {
  moduleTitle: string
  moduleDetails: ModuleDetails
}

type AllModules = Module[]

interface Store {
  moduleIsSelected: boolean
  retrievingSelectedDetails: boolean
  selectedModule: Module
  allModules: AllModules
  filteredDisplayItems: string[]
  setModuleIsSelected(bool: boolean): void
  setRetrievingSelectedDetails(bool: boolean): void
  setSelectedModule(module: Module): void
  setSelectedModuleDetails(moduleDetails: ModuleDetails): void
  getModuleDetails(): Promise<AllModules>
  restoreFilteredDisplayItems(): void
}

export const filteredModuleDetails = computed(() => {
  const validKeys = [...store.filteredDisplayItems]
  return Object.fromEntries(
    Object.entries(store.selectedModule.moduleDetails).filter(([key]) => validKeys.includes(key)),
  )
})

export const store = reactive<Store>({
  // Global State
  moduleIsSelected: false,
  retrievingSelectedDetails: false,
  selectedModule: {
    moduleTitle: '',
    moduleDetails: {
      moduleName: '',
      githubLink: '',
      submissionDate: '',
      updatedDate: '',
      installs: 0,
      updates: 0,
      institutions: 0,
      devProjects: 0,
      prodProjects: 0,
      totalProjects: 0,
    },
  },
  allModules: [],
  filteredDisplayItems: [
    'githubLink',
    'submissionDate',
    'updatedDate',
    'installs',
    'updates',
    'institutions',
    'devProjects',
    'prodProjects',
    'totalProjects',
  ],

  restoreFilteredDisplayItems() {
    this.filteredDisplayItems = [
      'githubLink',
      'submissionDate',
      'updatedDate',
      'installs',
      'updates',
      'institutions',
      'devProjects',
      'prodProjects',
      'totalProjects',
    ]
  },

  // Methods that modify global state
  setModuleIsSelected: function (bool: boolean) {
    this.moduleIsSelected = bool
  },

  setRetrievingSelectedDetails: function (bool: boolean) {
    this.retrievingSelectedDetails = bool
  },

  setSelectedModule: function (module: Module) {
    this.selectedModule = module
  },

  setSelectedModuleDetails: function (moduleDetails: ModuleDetails) {
    this.selectedModule.moduleDetails = moduleDetails
  },

  getModuleDetails: async function (): Promise<AllModules | []> {
    try {
      const res = await fetch('https://redcap.vumc.org/consortium/modules/')
      if (res.status !== 200) {
        throw new Error('Unable to retrieve module information at this time.')
      }
      const html = await res.text()
      const moduleListHTML = new DOMParser().parseFromString(html, 'text/html')
      const moduleTable = moduleListHTML.querySelector('#modules-table tbody')!
      const allModules: AllModules = Array.from(
        moduleTable?.querySelectorAll<HTMLTableRowElement>('tr'),
      ).map((row): Module => {
        const statsLink = row.querySelector<HTMLAnchorElement>('a.view-stats-link')
        const moduleTitle = statsLink?.dataset.moduleTitle ?? ''
        const moduleName = statsLink?.dataset.moduleName ?? ''
        const githubLink =
          row.querySelector<HTMLAnchorElement>('a.supporting-link[href*="github"]')?.href ?? ''
        const submissionDate = row.querySelector('td:nth-child(2)')?.textContent ?? ''
        const updatedDate = row.querySelector('td:nth-child(3)')?.textContent ?? ''

        return {
          moduleTitle: moduleTitle,
          moduleDetails: {
            moduleName: moduleName,
            githubLink: githubLink,
            submissionDate: submissionDate,
            updatedDate: updatedDate,
            installs: 0,
            updates: 0,
            institutions: 0,
            devProjects: 0,
            prodProjects: 0,
            totalProjects: 0,
          },
        }
      })

      // Sort Alphabetically
      allModules.sort((a, b) =>
        a.moduleTitle.localeCompare(b.moduleTitle, 'en', {
          numeric: true,
          sensitivity: 'base',
        }),
      )

      this.allModules = allModules
      // console.log(this.allModules)
      return allModules
    } catch (e) {
      const err = e as Error
      console.error(err.message)
      this.allModules = []
      return []
    }
  },
})
