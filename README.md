# Vue 個人作品集

以 Vue 3、Vue Router 和 Vite 製作的四頁作品集。範例姓名、技能和三件作品集中在 `src/data.js`。加入真實資料後，可將 `profile.demo` 改為 `false`，並為每件作品設定選填的 `github` 和 `demo` 網址。

## 開發

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## 作業重點

- 首頁、技能、作品列表和作品詳情各自使用 Vue 元件。
- `ProjectCard.vue` 從 props 接收作品，點擊「查看作品」時 emit `view-detail` 和作品 ID。
- `ProjectsView.vue` 接收事件後由 Vue Router 跳轉，詳情頁讀取 `route.params.id` 找出作品。
- 作品和技能由 `v-for` 渲染。收藏事件由父層處理，收藏狀態用 localStorage 儲存。
- 採用 hash 路由，GitHub Pages 可直接打開或重新整理作品詳情網址。

## GitHub Pages

到 repository 的 **Settings → Pages**，將 **Source** 設為 **GitHub Actions**。`main` 更新時，`.github/workflows/pages.yml` 會建置並部署靜態網站，也能從 Actions 手動執行。
