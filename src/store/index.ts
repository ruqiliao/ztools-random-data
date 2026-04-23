import { ztoolsDbSync } from './plugin'

const pinia = createPinia()
pinia.use(ztoolsDbSync)

export default pinia
