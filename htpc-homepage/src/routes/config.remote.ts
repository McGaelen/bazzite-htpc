import { query } from '$app/server'
import { file, type BunFile, type SystemError } from 'bun'
import { env } from '$env/dynamic/private'

export const getConfig = query(async () => {
  let config: App.HomepageConfig = {
    links: [],
  }

  let configFile: BunFile = file(env.HOMEPAGE_CONFIG_LOCATION)
  try {
    config = await configFile.json()
  } catch (e) {
    if ((e as SystemError).code === 'ENOENT') {
      console.warn(`Couldn't find config file; creating new one at ${env.HOMEPAGE_CONFIG_LOCATION}`)
    } else {
      console.error(`Failed to open config file.`, e)
      process.exit(1)
    }
  }

  return config
})
