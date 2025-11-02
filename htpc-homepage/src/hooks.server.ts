import { file, write } from 'bun'
import { env } from '$env/dynamic/private'
import { DEFAULT_CONFIG } from '$lib/constants'

const configFile = file(env.HOMEPAGE_CONFIG_LOCATION)

if (!(await configFile.exists())) {
  await write(configFile, JSON.stringify(DEFAULT_CONFIG))
}
