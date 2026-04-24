# ztools-random-data

一款 zTools 插件，用于生成随机数据，在系统开发等场景极其有用。如果帮到了你，请点一个 Star！

插件支持 **_多种数据自己组合_**、**_正则语法随机生成数据_**、**_使用 JavaScript 代码随机生成数据_**、**_批量生成_** 等特色功能。

插件的目的是帮助开发和测试人员在开发阶段进行数据测试，所有内置规则产生的数据都是虚假的，只确保符合特定校验规则，并不是真实存在的。

## 说明
2026-04-24： 基于https://github.com/iamxiyang/utools-random-data 的 ztools插件改造，增加Mockjs，可在指令和变量中使用_mock(Mock.mock)和_mock_random(Mock.Random)
```ts
// 指令中使用
${_mock_random.domain()}
${_mock({
        "object|2-4": {
          "110000": "北京市",
          "120000": "天津市",
          "130000": "河北省",
          "140000": "山西省"
        }
      })}
// 变量中使用
return _mock_random.domain();
return _mock({
        "object|2-4": {
          "110000": "北京市",
          "120000": "天津市",
          "130000": "河北省",
          "140000": "山西省"
        }
      });
```
## 下载

1. [releases](https://github.com/ruqiliao/ztools-random-data/releases)

## 使用

1. 安装后在 zTools 输入框直接输入 `随机` 或拼音首字母 `sj` 能够看到`随机数据-全部指令`功能选项，找到对应指令点击生成即可，插件会自动尝试粘贴到您所在输入框。
1. 如果觉得这样操作比较麻烦，在输入框中输入 `随机数据设置` 能够看到 `设置` 选项，开启 `快捷启动` 后就能直接在 zTools 中输入唤醒词汇使用，未开启的功能指令依旧能在全部指令中使用。
1. 在设置中还能够对 默认的规则进行修改、新增/修改自定义功能指令、新增/修改自定义变量 或 批量生成数据等。

## 常见问题

1. 为什么执行后没有结果？  
   插件在生成数据后，会自动尝试把内容粘贴到你的输入框，但某些场景无法自动输入（如开启了分离窗口、唤醒前不在输入框中等），如果没有自动输入，也可以手动粘贴使用。

## 参与贡献

非常欢迎你的加入！[提一个 Issue](https://github.com/ruqiliao/ztools-random-data/issues/) 或者提交一个 Pull Request。

**Pull Request:**

1. Fork 代码!
2. 创建自己的分支: `git checkout -b feat/xxxx`
3. 提交你的修改: `git commit -am 'feat(function): add xxxxx'`
4. 推送您的分支: `git push origin feat/xxxx`
5. 提交`pull request`

**Git 贡献提交规范:**

- `feat` 增加新功能
- `fix` 修复问题/BUG
- `style` 代码风格相关无影响运行结果的
- `perf` 优化/性能提升
- `refactor` 重构
- `revert` 撤销修改
- `test` 测试相关
- `docs` 文档/注释
- `chore` 依赖更新/脚手架配置修改等
- `workflow` 工作流改进
- `ci` 持续集成
- `types` 类型定义文件更改
- `wip` 开发中
