/**
 * 火舞專區（網址 /fire-dance）。
 *
 * intro：介紹段落，text 留空字串會顯示「待新增ing....」。
 * performances：表演／練習紀錄表格，欄位同目錄頁（title、category、status）。
 * photos：照片，加上 src（例如 '/images/fire-dance/01.jpg'，檔案放在 public/images/fire-dance/）就會顯示真正的照片。
 * videos：影片，三種寫法擇一：
 *   - 自己的影片檔：{ title, caption, video: '/images/fire-dance/01.mp4' }
 *   - YouTube：     { title, caption, youtube: '影片 ID（網址 v= 後面那串）' }
 *   - 還沒有影片：   { title, caption }  → 顯示佔位框
 */

const TODO = '待新增ing....';

export const fireDance = {
    '/fire-dance': {
        pageTitle: '火舞',
        logo: 'Sanxian — Fire Dance',
        back: { to: { path: '/', hash: '#fire-dance' }, label: '返回火舞' },
        hero: {
            subtitle: 'FIRE DANCE / PERFORMANCE ARCHIVE',
            title: '火舞紀錄',
            quote: '在火光裡練習專注與節奏，把每一次表演與練習留下來。',
            meta: ['COLLECTION / FIRE DANCE', 'FOCUS / PERFORMANCE'],
        },
        intro: [{ title: '關於火舞', text: TODO }],
        performances: [
            { title: '待新增表演一', category: '表演', status: 'COMING SOON' },
            { title: '待新增練習紀錄', category: '練習', status: 'COMING SOON' },
        ],
        photos: [
            { title: '表演照片', caption: '火舞表演現場' },
            { title: '練習照片', caption: '日常練習' },
            { title: '道具照片', caption: '我的火舞道具' },
        ],
        videos: [
            { title: '表演影片', caption: '火舞表演' },
            { title: '練習影片', caption: '練習紀錄' },
        ],
        tags: ['FIRE DANCE', 'PERFORMANCE', 'FLOW ARTS'],
    },
};
