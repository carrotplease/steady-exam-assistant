# 稳稳向前 · 独立备考助手

这是一个全新、独立的静态 PWA 项目，与旧 `steady-study` 网站没有代码或数据依赖。

## 当前首版功能
- 五个底部导航：首页、训练、计划、错题、我的
- 首页考试倒计时卡片、今日任务、本周重点
- 专项计时：开始、暂停、继续、结束保存
- 每周学习节奏与每日/每周复盘安排
- 错题添加、掌握后移除
- 本地数据统计、JSON 备份与恢复
- Service Worker 离线缓存

## 本地预览
直接打开 `index.html` 可体验大部分功能。离线缓存需通过 localhost 或 HTTPS 访问。

## 部署到 GitHub Pages
1. 在 GitHub 新建一个空仓库，例如 `steady-exam-assistant`。
2. 上传本目录所有文件到仓库根目录。
3. 仓库 Settings → Pages → Build and deployment，选择 Deploy from a branch，分支 `main`，目录 `/ (root)`。
4. 等待 Pages 发布完成后访问仓库对应的 `https://用户名.github.io/仓库名/`。

## 数据说明
数据保存在当前浏览器的 localStorage。请定期在“我的”页面导出备份。清理浏览器站点数据前先备份。
