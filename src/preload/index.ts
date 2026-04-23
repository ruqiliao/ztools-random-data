import fs from 'fs'

export const saveFile = async (filePath: string, buffer: any): Promise<boolean> => {
  await fs.promises.writeFile(filePath, buffer)
  return true
}

export const readFile = async (filePath: string): Promise<string> => {
  return fs.promises.readFile(filePath, { encoding: 'utf-8' })
}

// 捕获初次进入的数据，供 main.ts 加载慢时读取

ztools.onPluginEnter((res: any) => {
  console.log('插件进入，接收数据：', res);
  (window as any)._ztools_entry = res
})