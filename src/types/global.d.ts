import type { ZToolsApi } from '@ztools-center/ztools-api-types'

declare global {
  const ztools: ZToolsApi
  interface Window {
    ztools: ZToolsApi
  }
}
