export const debug = (...args: any) => {
  if (ztools.isDev?.()) {
    console.log(...args)
  }
}

export const openUrl = (url: string) => {
  window.ztools ? ztools.shellOpenExternal(url) : window.open(url, '_blank')
}

export const copyText = (text: string) => {
  window.ztools ? ztools.copyText(text) : navigator.clipboard.writeText(text)
}
