/**
 * 所有「目錄」頁面的內容。
 * key 就是網址路徑；新增一個目錄只要在這裡加一筆，並在首頁卡片連到它。
 *
 * row 欄位：title（名稱）、category（分類）、status（狀態）、to（選填，連到詳細頁）
 */

const COMING_SOON = 'COMING SOON';

const back = {
    projects: { to: { path: '/', hash: '#projects' }, label: '返回作品集' },
    life: { to: { path: '/', hash: '#life' }, label: '返回有趣的生活' },
    coding: { to: { path: '/', hash: '#coding' }, label: '返回程式解題' },
    circuits: { to: { path: '/', hash: '#circuits' }, label: '返回電子電路設計' },
    security: { to: { path: '/', hash: '#security' }, label: '返回資安學習' },
};

export const directories = {
    /* ---------- 作品集 ---------- */
    '/projects/software': {
        pageTitle: '軟體專案目錄',
        logo: 'Sanxian — Software Projects',
        variant: 'project',
        back: back.projects,
        hero: {
            subtitle: 'SOFTWARE / PROJECT DIRECTORY',
            title: '軟體專案目錄',
            quote: '整理軟體作品與開發紀錄，從遊戲邏輯到桌面工具，持續累積實作經驗。',
            meta: ['COLLECTION / SOFTWARE', 'FOCUS / DEVELOPMENT'],
        },
        listTitle: '專案列表',
        columns: ['專案名稱', '技術', '狀態'],
        rows: [
            { title: '遊戲邏輯專案', category: 'Godot / GDScript', status: 'IN PROGRESS' },
            { title: '桌面軟體專案', category: 'C# / WPF', status: 'IN PROGRESS' },
        ],
        tags: ['GODOT', 'GDSCRIPT', 'GAME LOGIC'],
    },
    '/projects/hardware': {
        pageTitle: '硬體整合專案目錄',
        logo: 'Sanxian — Hardware Projects',
        variant: 'project',
        back: back.projects,
        hero: {
            subtitle: 'HARDWARE / PROJECT DIRECTORY',
            title: '硬體整合專案目錄',
            quote: '整理微控制器、感測器與周邊模組的整合紀錄，讓硬體系統從設計走向實作。',
            meta: ['COLLECTION / HARDWARE', 'FOCUS / INTEGRATION'],
        },
        listTitle: '專案列表',
        columns: ['專案名稱', '整合內容', '狀態'],
        rows: [
            { title: '感測器資料整合', category: 'Sensor / MCU', status: 'IN PROGRESS' },
            { title: '微控制器周邊控制', category: 'Embedded / GPIO', status: 'IN PROGRESS' },
            { title: '電子電路系統整合', category: 'Circuit / Testing', status: 'IN PROGRESS' },
        ],
        tags: ['MICROCONTROLLER', 'SENSORS', 'EMBEDDED'],
    },

    /* ---------- 有趣的生活 ---------- */
    '/life/activities': {
        pageTitle: '活動目錄',
        logo: 'Sanxian — Activity Archive',
        variant: 'world',
        back: back.life,
        hero: {
            subtitle: 'ACTIVITY / ARCHIVE',
            title: '活動目錄',
            quote: '記錄參與過的活動、營隊與交流，把每一次投入留下來。',
            meta: ['COLLECTION / ACTIVITIES', 'FOCUS / PARTICIPATION'],
            metaClass: 'problem-meta',
        },
        listTitle: '活動列表',
        columns: ['活動名稱', '活動工作', '狀態'],
        rows: [
            { title: '2026 g0v Summit', category: '場務餐飲股', status: 'RECORDED', to: '/life/activities/g0v-summit-2026' },
            { title: 'SCIST x SCAICT 2026 聯合寒訓', category: '活動組員', status: 'RECORDED', to: '/life/activities/scist-camp-2026' },
            { title: '全國高級中等學校學生工業類技藝賽', category: '選手', status: 'RECORDED', to: '/life/activities/industrial-skills-2025' },
            { title: '第 55 屆全國技能競賽南區分區賽', category: '選手', status: 'RECORDED', to: '/life/activities/national-skills-55' },
        ],
        tags: ['ACTIVITIES', 'CAMP', 'SEMINAR'],
    },
    '/life/gatherings': {
        pageTitle: '聚會目錄',
        logo: 'Sanxian — Gathering Archive',
        variant: 'world',
        back: back.life,
        hero: {
            subtitle: 'GATHERING / ARCHIVE',
            title: '聚會目錄',
            quote: '記錄和朋友相聚的時光，把每一次見面留下成為值得回看的回憶。',
            meta: ['COLLECTION / GATHERINGS', 'FOCUS / FRIENDS'],
            metaClass: 'problem-meta',
        },
        listTitle: '聚會列表',
        columns: ['聚會名稱', '活動類型', '狀態'],
        rows: [
            { title: '朋友聚會', category: '朋友', status: 'RECORDED' },
            { title: '社群交流', category: '交流', status: 'RECORDED' },
            { title: '共同活動', category: '活動', status: 'RECORDED' },
            { title: '日常聚餐', category: '生活', status: 'RECORDED' },
        ],
        tags: ['GATHERINGS', 'FRIENDS', 'MEMORIES'],
    },

    /* ---------- 程式解題 ---------- */
    '/code/cpe': {
        pageTitle: 'CPE 題目目錄',
        logo: 'Sanxian — CPE Archive',
        back: back.coding,
        hero: {
            subtitle: 'CPE / PROBLEM DIRECTORY',
            title: 'CPE 歷屆題目目錄',
            quote: '把每一次練習整理成可以回頭查找的解題紀錄。',
            meta: ['COLLECTION / CPE', 'LANGUAGE / C++'],
        },
        listTitle: '題目列表',
        columns: ['題目名稱', '分類', '狀態'],
        rows: [
            { title: '待整理題目一', category: '基礎實作', status: COMING_SOON },
            { title: '待整理題目二', category: '數學／邏輯', status: COMING_SOON },
            { title: '待整理題目三', category: '字串／陣列', status: COMING_SOON },
            { title: '待整理題目四', category: '排序／搜尋', status: COMING_SOON },
        ],
        tags: ['CPE', 'PROBLEM DIRECTORY', 'C++'],
    },
    '/code/apcs': {
        pageTitle: 'APCS 題目目錄',
        logo: 'Sanxian — APCS Archive',
        back: back.coding,
        hero: {
            subtitle: 'APCS / PROBLEM DIRECTORY',
            title: 'APCS 題目目錄',
            quote: '從觀念題到實作題，整理每一次練習留下的思考與方法。',
            meta: ['COLLECTION / APCS', 'LANGUAGE / C++'],
        },
        listTitle: '題目列表',
        columns: ['題目名稱', '類型', '狀態'],
        rows: [
            { title: '201603-1 b964.1. 成績指標', category: '排序／搜尋', status: 'AVAILABLE', to: '/code/apcs/b964' },
            { title: '202512-b1 串燒', category: '計數／實作', status: 'AVAILABLE', to: '/code/apcs/p918' },
            { title: '待整理選擇題三', category: '程式閱讀', status: COMING_SOON },
            { title: '待整理實作題四', category: '基礎實作', status: COMING_SOON },
        ],
        tags: ['APCS', 'C++', 'IMPLEMENTATION'],
    },
    '/code/leetcode': {
        pageTitle: 'LeetCode 題目目錄',
        logo: 'Sanxian — LeetCode',
        back: back.coding,
        hero: {
            subtitle: 'LEETCODE / PROBLEM DIRECTORY',
            title: 'LeetCode 題目目錄',
            quote: '將每日練習拆成清楚的主題，從理解解法開始累積演算法能力。',
            meta: ['COLLECTION / LEETCODE', 'LANGUAGE / C++'],
        },
        listTitle: '題目列表',
        columns: ['題目名稱', '主題', '難度'],
        rows: [
            { title: '待整理題目一', category: 'Array／Hash Table', status: 'EASY' },
            { title: '待整理題目二', category: 'Two Pointers', status: 'EASY' },
            { title: '待整理題目三', category: 'Binary Search', status: 'MEDIUM' },
            { title: '待整理題目四', category: 'Dynamic Programming', status: 'MEDIUM' },
        ],
        tags: ['LEETCODE', 'C++', 'ALGORITHM'],
    },
    '/code/zerojudge': {
        pageTitle: 'ZeroJudge 題目目錄',
        logo: 'Sanxian — ZeroJudge',
        back: back.coding,
        hero: {
            subtitle: 'ZEROJUDGE / PROBLEM DIRECTORY',
            title: 'ZeroJudge 題目目錄',
            quote: '從基礎語法開始，把每一道題目變成更穩定的解題能力。',
            meta: ['COLLECTION / ZEROJUDGE', 'LANGUAGE / C++'],
        },
        listTitle: '題目列表',
        columns: ['題目名稱', '分類', '狀態'],
        rows: [
            { title: '待整理入門題一', category: '基礎語法', status: COMING_SOON },
            { title: '待整理字串題一', category: '字串處理', status: COMING_SOON },
            { title: '待整理陣列題一', category: '陣列／迴圈', status: COMING_SOON },
            { title: '待整理數學題一', category: '數學／邏輯', status: COMING_SOON },
        ],
        tags: ['ZEROJUDGE', 'C++', 'PROBLEM SOLVING'],
    },

    /* ---------- 電子電路設計 ---------- */
    '/circuits/circuit': {
        pageTitle: '電路設計目錄',
        logo: 'Sanxian — Circuit Design',
        back: back.circuits,
        hero: {
            subtitle: 'CIRCUIT / PROJECT DIRECTORY',
            title: '電路設計目錄',
            quote: '從需求與規格開始，將電路想法轉化成可以驗證的設計。',
            meta: ['COLLECTION / CIRCUIT DESIGN', 'FOCUS / SCHEMATIC & PCB'],
        },
        listTitle: '專案列表',
        columns: ['專案名稱', '設計內容', '狀態'],
        rows: [
            { title: '待整理電路專案一', category: '原理圖設計', status: COMING_SOON },
            { title: '待整理電路專案二', category: '元件選擇', status: COMING_SOON },
            { title: '待整理電路專案三', category: 'PCB 佈局', status: COMING_SOON },
            { title: '待整理電路專案四', category: '測試驗證', status: COMING_SOON },
        ],
        tags: ['CIRCUIT DESIGN', 'SCHEMATIC', 'PCB'],
    },
    '/circuits/digital': {
        pageTitle: '數位電子目錄',
        logo: 'Sanxian — Digital Electronics',
        back: back.circuits,
        hero: {
            subtitle: 'DIGITAL / PROJECT DIRECTORY',
            title: '數位電子目錄',
            quote: '從邏輯閘與訊號開始，記錄數位電路設計、測試與控制的學習過程。',
            meta: ['COLLECTION / DIGITAL LOGIC', 'FOCUS / CIRCUIT TESTING'],
        },
        listTitle: '專案列表',
        columns: ['專案名稱', '內容分類', '狀態'],
        rows: [
            { title: '待整理邏輯專案一', category: '邏輯閘', status: COMING_SOON },
            { title: '待整理邏輯專案二', category: '組合邏輯', status: COMING_SOON },
            { title: '待整理邏輯專案三', category: '時序電路', status: COMING_SOON },
            { title: '待整理邏輯專案四', category: '訊號測試', status: COMING_SOON },
        ],
        tags: ['DIGITAL LOGIC', 'CIRCUIT', 'TESTING'],
    },
    '/circuits/hardware': {
        pageTitle: '硬體整合目錄',
        logo: 'Sanxian — Hardware Integration',
        back: back.circuits,
        hero: {
            subtitle: 'HARDWARE / INTEGRATION DIRECTORY',
            title: '硬體整合目錄',
            quote: '把微控制器、感測器與周邊模組整合成可以實際運作的硬體系統。',
            meta: ['COLLECTION / HARDWARE INTEGRATION', 'FOCUS / SYSTEM TESTING'],
        },
        listTitle: '專案列表',
        columns: ['專案名稱', '整合內容', '狀態'],
        rows: [
            { title: '待整理整合專案一', category: '微控制器', status: COMING_SOON },
            { title: '待整理整合專案二', category: '感測器模組', status: COMING_SOON },
            { title: '待整理整合專案三', category: '通訊介面', status: COMING_SOON },
            { title: '待整理整合專案四', category: '系統測試', status: COMING_SOON },
        ],
        tags: ['HARDWARE', 'MICROCONTROLLER', 'SYSTEM TESTING'],
    },

    /* ---------- 資安 ---------- */
    '/security/web': {
        pageTitle: 'Web 資安學習目錄',
        logo: 'Sanxian — Web Security',
        back: back.security,
        hero: {
            subtitle: 'WEB SECURITY / LEARNING DIRECTORY',
            title: 'Web 資安學習目錄',
            quote: '從 Web 運作原理開始，建立理解、分析與防護網站的基礎能力。',
            meta: ['COLLECTION / WEB SECURITY', 'FOCUS / DEFENSIVE LEARNING'],
        },
        listTitle: '學習目錄',
        columns: ['學習主題', '內容分類', '狀態'],
        rows: [
            { title: '待新增', category: '待新增', status: '待新增' },
            { title: '待新增', category: '待新增', status: '待新增' },
            { title: '待新增', category: '待新增', status: '待新增' },
            { title: '待新增', category: '待新增', status: '待新增' },
        ],
        tags: ['WEB SECURITY', 'HTTP', 'OWASP'],
    },
    '/security/notes': {
        pageTitle: '資安筆記目錄',
        logo: 'Sanxian — Security Notes',
        back: back.security,
        hero: {
            subtitle: 'SECURITY / NOTES DIRECTORY',
            title: '資安筆記目錄',
            quote: '把每次學習與實作留下紀錄，整理成可以回頭複習的資安筆記。',
            meta: ['COLLECTION / SECURITY NOTES', 'FOCUS / LEGAL LABS'],
        },
        listTitle: '筆記列表',
        columns: ['筆記主題', '內容分類', '狀態'],
        rows: [
            { title: '資安基礎觀念', category: 'CIA Triad／威脅模型', status: COMING_SOON },
            { title: '工具使用紀錄', category: 'Linux／CLI', status: COMING_SOON },
            { title: '合法靶場練習', category: 'CTF／Lab', status: COMING_SOON },
            { title: '學習心得整理', category: 'Review／Reflection', status: COMING_SOON },
        ],
        tags: ['SECURITY NOTES', 'CTF', 'LEGAL LAB'],
    },
};
