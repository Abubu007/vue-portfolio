export const profile = {
  name: '阿布布',
  role: '職訓學員',
  bio: '從一行程式碼開始，把想法做成可以使用的網站。這是我的職訓練習筆記，收錄 Vue 元件、網頁介面和互動設計。',
  demo: true,
}

export const skills = [
  { name: 'HTML', icon: 'H5', description: '使用語意化標籤組織頁面，讓結構清楚、容易閱讀。' },
  { name: 'CSS', icon: 'CSS', description: '運用 Grid 和 Flexbox 製作響應式版面。' },
  { name: 'JavaScript', icon: 'JS', description: '處理資料、事件與網頁互動。' },
  { name: 'Vue.js', icon: 'Vue', description: '拆分元件，透過 props 和 emits 連接資料與互動。' },
  { name: 'Vue Router', icon: '↗', description: '建立多頁導覽，使用動態路徑顯示內容。' },
  { name: 'Git', icon: 'Git', description: '管理版本，將網站發布到 GitHub Pages。' },
]

export const projects = [
  {
    id: 'taiwan-trip', title: '台灣小旅行', category: '網站', visual: '⛰', theme: 'trip',
    summary: '用卡片整理想去的景點，隨時回看收藏清單。',
    description: '以台灣景點為主題的介面練習。使用元件呈現景點資料，讓收藏狀態同步更新到清單。',
    tags: ['Vue', 'CSS', 'localStorage'],
  },
  {
    id: 'shopping-list', title: '日常購物清單', category: '工具', visual: '☑', theme: 'list',
    summary: '快速新增待買項目，完成後一鍵勾選。',
    description: '把購物筆記整理成可新增、勾選和刪除的清單。練習將表單、項目和統計拆成獨立元件。',
    tags: ['Vue', 'JavaScript'],
  },
  {
    id: 'weather-board', title: '城市天氣看板', category: '工具', visual: '☀', theme: 'weather',
    summary: '用一個畫面瀏覽城市天氣與一週趨勢。',
    description: '使用範例天氣資料練習切換城市、排版預報卡片和顯示不同天氣狀態。',
    tags: ['Vue', 'CSS Grid'],
  },
]
