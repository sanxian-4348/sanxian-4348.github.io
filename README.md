# Sanxian - Ink & Code

個人作品與技術成長展示網站，使用 Vue 3 + Vite 製作。

## 開發

```bash
npm install      # 第一次使用時安裝套件
npm run dev      # 本機預覽（存檔會自動更新）
npm run build    # 產生正式版到 dist/
```

推到 `main` 分支後，GitHub Actions 會自動建置並部署到 GitHub Pages。

## 新增內容

網站內容都放在 `src/data/`，一般更新只需要改這些檔案：

| 想做的事 | 修改的檔案 |
| --- | --- |
| 改首頁（自我介紹、證照、經歷、卡片、聯絡方式） | `src/data/home.js` |
| 在目錄頁新增一列（題目、專案、筆記） | `src/data/directories.js` |
| 新增一篇解題 | `src/data/problems.js`，再到 `directories.js` 的該列加上 `to` |
| 寫活動心得、放照片 | `src/data/activities.js` |

- 文字寫成 `{ zh: '中文', en: 'English' }` 就會跟著首頁的語言切換。
- 照片放在 `public/images/`，資料裡用 `/images/檔名.jpg` 引用。
- 舊版的 `.html` 網址會自動轉到新網址（見 `src/router.js` 的 `legacy`）。

## 專案結構

```
src/
  data/         網站內容
  views/        頁面（首頁、目錄、解題、活動）
  components/   共用元件
  composables/  主題、語言切換
  styles/       樣式
public/images/  圖片
```

## 作者

Sanxian 三線

- GitHub: [sanxian-4348](https://github.com/sanxian-4348)
- Instagram: [@11_sanxian](https://www.instagram.com/11_sanxian/)
