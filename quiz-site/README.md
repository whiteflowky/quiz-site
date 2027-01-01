# 知问 · 在线刷题网站

这是一个可直接部署到 GitHub Pages 的前端第一版，包含学习概览、题库中心、刷题流程、错题本计数、答题统计卡片和移动端布局。

## 本地预览

在此目录运行任意静态服务器，例如：

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000`。

## 部署到 GitHub Pages

把 `quiz-site` 文件夹中的文件放入仓库根目录，进入仓库的 Settings → Pages，选择 `Deploy from a branch`、`main` 和 `/ (root)`。

当前版本用浏览器 localStorage 保存错题标记，适合先体验产品。要实现真正的多人账号、跨设备进度和管理员题库管理，需要接入 Supabase Auth 与 Database，再将 `app.js` 中的本地读写替换为 Supabase 查询。
