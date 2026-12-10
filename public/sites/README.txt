# 本地独立作品网站存放说明

如果你希望将 5 个独立作品的打包静态网页（包含 index.html 与资源文件）一并随本作品集打包上线，
可以直接放在本目录下的对应子文件夹中：

- public/sites/pickleball/         -> 匹克球游戏
- public/sites/smart-remote/       -> 智能遥控器
- public/sites/electronic-flower/  -> 电子花
- public/sites/digital-twin/       -> 数字孪生学习
- public/sites/ai-prompts/         -> AI 生图提示词集

放入后，只需打开 src/data/deskWorks.ts，将对应作品的 url 改为：
  './sites/pickleball/index.html'
即可一键生效，面试官点桌上对应物品便会直接打开该网站。
