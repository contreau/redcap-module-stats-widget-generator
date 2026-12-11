export interface ModuleDetails {
  moduleName: string
  githubLink: string
  submissionDate: string
  updatedDate: string
  installs: number
  updates: number
  institutions: number
  devProjects: number
  prodProjects: number
  totalProjects: number
  [key: string]: string | number
}
