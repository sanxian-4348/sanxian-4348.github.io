/**
 * 活動心得頁。key 是網址路徑。
 * sections：心得段落，text 留空字串會顯示「待新增ing....」。
 * photos：加上 src（例如 '/images/g0v/01.jpg'，檔案放在 public/images/g0v/）就會顯示真正的照片。
 */

const activityBack = { to: '/life/activities', label: '返回活動目錄' };
const TODO = '待新增ing....';

export const activities = {
    '/life/activities/g0v-summit-2026': {
        pageTitle: '2026 g0v Summit',
        logo: 'Sanxian — g0v Summit',
        back: activityBack,
        hero: {
            subtitle: '2026 g0v SUMMIT / EVENT NOTES',
            title: '在 g0v Summit 年會中學到的事',
            quote: '第一次參與 g0v Summit，從場務餐飲股的工作中認識開放社群，也把一次大型活動的現場經驗記錄下來。',
            meta: ['2026 / g0v SUMMIT', 'ROLE / 場務餐飲股'],
        },
        sections: [{ title: '我的學習', text: TODO }],
        photos: [
            { title: '活動現場照片', caption: 'g0v Summit 年會現場' },
            { title: '工作紀錄照片', caption: '場務餐飲股' },
            { title: '和夥伴的合照', caption: '社群交流' },
        ],
        tags: ['G0V SUMMIT', 'EVENT', 'COMMUNITY'],
    },
    '/life/activities/scist-camp-2026': {
        pageTitle: 'SCIST x SCAICT 2026 聯合寒訓',
        logo: 'Sanxian — SCIST x SCAICT',
        back: activityBack,
        hero: {
            subtitle: '2026 WINTER CAMP / EVENT NOTES',
            title: 'SCIST x SCAICT 2026 聯合寒訓',
            quote: '在活動組的工作中，學習如何和夥伴一起規劃、溝通與執行一場完整的活動。',
            meta: ['2026 / WINTER CAMP', 'ROLE / 活動組員'],
        },
        sections: [{ title: '我的學習', text: TODO }],
        photos: [
            { title: '寒訓活動現場', caption: 'SCIST x SCAICT 聯合寒訓' },
            { title: '活動準備紀錄', caption: '活動組工作' },
            { title: '和夥伴的合照', caption: '團隊交流' },
        ],
        tags: ['WINTER CAMP', 'TEAMWORK', 'COMMUNITY'],
    },
    '/life/activities/industrial-skills-2025': {
        pageTitle: '全國高級中等學校學生工業類技藝賽',
        logo: 'Sanxian — Skills Competition',
        back: activityBack,
        hero: {
            subtitle: 'SKILLS COMPETITION / EXPERIENCE',
            title: '全國高級中等學校學生工業類技藝賽',
            quote: '記錄成為電腦軟體設計選手後，從賽前準備到正式比賽一路累積的緊張、專注與成長。',
            meta: ['INDUSTRIAL SKILLS', 'ROLE / 電腦軟體設計選手'],
        },
        sections: [
            { title: '比賽前', text: TODO },
            { title: '比賽心得', text: TODO },
        ],
        photos: [
            { title: '賽前練習紀錄', caption: '準備與訓練' },
            { title: '比賽現場', caption: '正式競賽' },
            { title: '參賽紀念', caption: '留下這段經歷' },
        ],
        tags: ['SKILLS COMPETITION', 'SOFTWARE DESIGN', 'EXPERIENCE'],
    },
    '/life/activities/national-skills-55': {
        pageTitle: '第 55 屆全國技能競賽南區分區賽',
        logo: 'Sanxian — Skills Competition',
        back: activityBack,
        hero: {
            subtitle: '55TH NATIONAL SKILLS / SOUTHERN REGION',
            title: '第 55 屆全國技能競賽南區分區賽',
            quote: '記錄參加網頁技術競賽的準備過程，以及在南區分區賽現場所累積的經驗與成長。',
            meta: ['REGIONAL CONTEST', 'ROLE / 網頁技術選手'],
        },
        sections: [
            { title: '比賽前', text: TODO },
            { title: '比賽心得', text: TODO },
        ],
        photos: [
            { title: '賽前準備紀錄', caption: '練習與測試' },
            { title: '比賽現場', caption: '網頁技術競賽' },
            { title: '參賽紀念', caption: '南區分區賽' },
        ],
        tags: ['SKILLS COMPETITION', 'WEB TECHNOLOGY', 'EXPERIENCE'],
    },
};
