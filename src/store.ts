import { reactive } from 'vue'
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
  setModuleIsSelected(bool: boolean): void
  setRetrievingSelectedDetails(bool: boolean): void
  setSelectedModule(module: Module): void
  setSelectedModuleDetails(moduleDetails: ModuleDetails): void
  getModuleDetails(): Promise<AllModules>
}

export const store = reactive<Store>({
  // Global State
  moduleIsSelected: false,
  retrievingSelectedDetails: false,
  selectedModule: {
    moduleTitle: '',
    moduleDetails: {
      moduleName: '',
      installs: 0,
      updates: 0,
      institutions: 0,
      devProjects: 0,
      prodProjects: 0,
      totalProjects: 0,
    },
  },
  allModules: [],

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

      const allModules: AllModules = Array.from(
        moduleListHTML.querySelectorAll<HTMLElement>('[data-module-name]'),
      ).map((module): Module => {
        return {
          moduleTitle: module.dataset.moduleTitle ?? '',
          moduleDetails: {
            moduleName: module.dataset.moduleName ?? '',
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
        a.moduleTitle.localeCompare(b.moduleTitle, undefined, {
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
