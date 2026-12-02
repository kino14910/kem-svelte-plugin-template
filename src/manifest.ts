import manifest from '../manifest.json'

export const pluginId = manifest.id
export const pluginLabel = manifest.client.label

/** Settings keys are namespaced by plugin ID; the manifest declares them. */
export const settingKey = (name: string) => `${pluginId}.${name}`
