import { useAppStore } from '../store/app.store'
import { evaluate } from '../utils/variable'
import { _clearAddressCaches } from '../variables/modules/address'

function replaceTemplate(  str: string,  replacer: (content: string) => string): string {
  let result = '';
  let i = 0;
  const len = str.length;

  while (i < len) {
    // 匹配 ${ 开头
    if (i < len - 1 && str[i] === '$' && str[i + 1] === '{') {
      i += 2;
      const start = i;
      let braceCount = 0;

      // 找到匹配的 }
      while (i < len) {
        const c = str[i];
        if (c === '{') braceCount++;
        else if (c === '}') {
          if (braceCount === 0) {
            // 取出内容并替换
            const content = str.slice(start, i).trim();
            result += replacer(content);
            i++;
            break;
          } else {
            braceCount--;
          }
        }
        i++;
      }
    } else {
      // 普通字符直接追加
      result += str[i];
      i++;
    }
  }

  return result;
}
// 解析内容
export const runCmd = (content: string) => {
  const appStore = useAppStore()
  if (!content) return ''
  let tempCaches: { [key: string]: string } = {}
  const parseContent = replaceTemplate(content, (p1) => {
// ${域名}
    // ${身份证号()}
    // ${文本()}
    // ${文本(10)}
    // ${文本(10,20)}
    // ${正则(/[a-zA-Z0-9]{6,12}/)}
    // ${日期(YYYY-MM-DD HH:mm:ss)}
    // ${日期(YYYY-MM-DDHH:mm:ss)}
    // {"accountType":1,"username":"${时间戳}","mobile":"${手机号}","email":"${邮箱}","roleIdList":[2],"isSecondConfirm":true,"deptId":120,"id":null}
   var match = `\${${p1}}`
    if (tempCaches[match]) {
      // 如果在一个内容中出现相同的变量，则始终返回相同内容
      return tempCaches[match]
    }
    if (p1.startsWith('_')) {
      const result = evaluate(`return JSON.stringify(${p1});`)
      tempCaches[match] = result
      return result
    }

    // 解析方法名
    const fun = match.replace(/\(.*?\)/, '')
    // 解析出来参数
    const macthArguments = match.match(/\((.*?)\)/)?.[1] || ''
    let _arguments = fun === '${正则}' ? [macthArguments] : macthArguments.split(',')

    const variable = appStore.allVariablesObject[fun]

    if (variable) {
      let result

      if ((variable as Variables).code) {
        result = evaluate((variable as Variables).code)
      }

      if ((variable as SystemVariables).fun) {
        result = (variable as SystemVariables)?.fun(..._arguments.filter((i) => i))
      }

      // 缓存结果便于后续使用
      tempCaches[match] = result
      return result
    }

    return `\${${p1}}`
  })
  _clearAddressCaches()
  return parseContent.trim()
}
