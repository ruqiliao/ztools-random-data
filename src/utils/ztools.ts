import { ElNotification } from 'element-plus'

// 粘贴指令
export const paste = () => {
  if (ztools.isMacOS()) {
    ztools.simulateKeyboardTap('v', 'command')
  }
  if (ztools.isWindows() || ztools.isLinux()) {
    ztools.simulateKeyboardTap('v', 'ctrl')
  }
}

export const isDetach = () => {
  return ztools.getWindowType() === 'detach'
}

const showTips = () => {
  ztools.showNotification('生成的内容会自动尝试粘贴到你的输入框，如果没有自动输入，也可以手动粘贴使用，此提示只出现1次')
}

let isFirstUse = !ztools?.dbStorage?.getItem('is-first-use')

// 执行隐藏窗口、复制粘贴、退出插件步骤
export const copyPasteOut = (text: string) => {
  if (ztools.hideMainWindowPasteText) {
    ztools.hideMainWindowPasteText(text)
  } else if (!isDetach()) {
    ztools.hideMainWindow()
    ztools.copyText(text)
    paste()
  }

  if (isFirstUse) {
    showTips()
    ztools.dbStorage.setItem('is-first-use', new Date().getTime())
    isFirstUse = false
  } else if (isDetach()) {
    ElNotification.success('数据已生成，分离窗口下会影响自动粘贴，请手动粘贴使用')
  }

  if (isDetach()) {
    ztools.copyText(text)
  } else {
    ztools.outPlugin()
  }
}
