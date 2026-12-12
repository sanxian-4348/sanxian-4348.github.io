/**
 * 首頁內容。
 * 文字可以寫成字串（中英文都一樣），或 { zh, en } 物件（切換語言時會換）。
 */

export const nav = [
    { id: 'about', label: { zh: '關於', en: 'About' }, icon: 'M4 20h16M6 20V8l6-4 6 4v12M9 20v-5h6v5' },
    { id: 'projects', label: { zh: '作品', en: 'Projects' }, icon: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5-8 4.5m-8-4.5 8 4.5' },
    { id: 'life', label: { zh: '生活', en: 'Life' }, icon: 'M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z' },
    { id: 'fire-dance', label: { zh: '火舞', en: 'Fire Dance' }, icon: 'M12 21c-3.9 0-7-2.8-7-6.5 0-3 2-5 3.5-6.5.3 2 1.3 3.2 2.5 3.5C11 8 12 5 15 3c-.5 3 1.2 4.6 2.5 6.3C18.6 10.8 19 12.5 19 14.5c0 3.7-3.1 6.5-7 6.5Zm0 0c-1.7 0-3-1.2-3-2.8 0-1.5 1.2-2.6 2-3.4.3 1 .9 1.5 1.5 1.6.3-1 .8-1.8 1.7-2.4.5 1.6 1.8 2.5 1.8 4.2 0 1.6-1.3 2.8-3 2.8' },
    { id: 'coding', label: { zh: '解題', en: 'Problems' }, icon: 'm8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16' },
    { id: 'circuits', label: { zh: '電路', en: 'Circuits' }, icon: 'M4 4h6v6H4zM14 14h6v6h-6zM10 7h4m-7 3v4m10 0v-4m-3 7h-4' },
    { id: 'security', label: { zh: '資安', en: 'Security' }, icon: 'M12 3 20 6v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3Zm0 5v4m0 4h.01' },
    { id: 'contact', label: { zh: '聯絡', en: 'Contact' }, icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
];

export const hero = {
    title: { zh: '程長日誌', en: 'Code & Growth Log' },
    quote: '「Developer & Hardware Engineer 紀錄專案作品與技術成長」',
    greeting: { zh: '你好，我是 Sanxian', en: 'Hello, I am Sanxian.' },
};

export const about = {
    title: { zh: '關於我', en: 'ABOUT ME' },
    schoolPrefix: { zh: '就讀', en: 'Studying at ' },
    school: {
        zh: '雲林科技大學智慧機器人學士學位學程(智慧跨域技優專班)',
        en: "the Intelligent Robotics Bachelor's Program at National Yunlin University of Science and Technology.",
    },
    certifications: [
        { zh: '電腦硬體裝修乙級', en: 'Computer Hardware Repair - Level B' },
        { zh: '數位電子乙級', en: 'Digital Electronics - Level B' },
        { zh: '網頁設計丙級', en: 'Web Design - Level C' },
    ],
    experiences: [
        {
            event: { zh: '全國高級中等學校學生工業類技藝賽', en: 'National Senior High School Industrial Skills Competition' },
            role: { zh: '05 電腦軟體設計選手', en: 'Contestant, Computer Software Design' },
        },
        {
            event: { zh: '第55屆全國技能競賽南區分區賽', en: '55th National Skills Competition, Southern Regional Contest' },
            role: { zh: '青年組 17 網頁技術選手', en: 'Youth Division, Web Technologies Contestant' },
        },
        {
            event: '2026 g0v Summit',
            role: { zh: '場務組', en: 'Event Operations Team' },
        },
        {
            event: { zh: 'SCIST x SCAICT 2026 聯合寒訓', en: 'SCIST x SCAICT 2026 Joint Winter Camp' },
            role: { zh: '活動組', en: 'Event Team' },
        },
    ],
    stack: ['C# / .NET', 'C++', 'PYTHON', 'PHP', 'SQL', 'UNITY'],
    photo: '/images/profile.jpg',
};

const COMING_SOON = { zh: '待新增ing....', en: 'Coming soon....' };

/**
 * 首頁的卡片區塊，依順序顯示。編號（01 / 02 ...）會自動產生，關於我是 01。
 */
export const sections = [
    {
        id: 'projects',
        title: { zh: '作品集', en: 'PROJECTS' },
        cards: [
            {
                label: 'PROJECT 01 / GAME LOGIC',
                title: { zh: '軟體專案', en: 'Software Projects' },
                to: '/projects/software',
                text: { zh: '專案產生中ing.....', en: 'Project in progress.....' },
                tags: ['GODOT', 'GDSCRIPT'],
            },
            {
                label: 'PROJECT 02 / HARDWARE INTEGRATION',
                title: { zh: '硬體整合專案', en: 'Hardware Integration Projects' },
                to: '/projects/hardware',
                text: { zh: '整理微控制器、感測器與周邊模組的整合紀錄。', en: 'Integration records for microcontrollers, sensors, and peripheral modules.' },
                tags: ['MICROCONTROLLER', 'EMBEDDED'],
            },
        ],
    },
    {
        id: 'life',
        title: { zh: '有趣的生活', en: 'LIFE' },
        cards: [
            {
                label: 'WORLD 01 / GAME LOGIC',
                title: { zh: '活動', en: 'Activities' },
                to: '/life/activities',
                text: { zh: '到處探索ing.....', en: 'Exploring everywhere.....' },
                tags: ['camp', 'seminar', 'work'],
            },
            {
                label: 'WORLD 02 / SOFTWARE',
                title: { zh: '聚會', en: 'Gatherings' },
                to: '/life/gatherings',
                text: { zh: '傻逼', en: 'Casual time with friends.' },
                tags: ['friend'],
            },
        ],
    },
    {
        id: 'fire-dance',
        title: { zh: '火舞', en: 'FIRE DANCE' },
        cards: [
            {
                label: 'FIRE 01 / PERFORMANCE',
                title: { zh: '表演紀錄', en: 'Performances' },
                to: '/fire-dance#performances',
                text: { zh: '記錄每一場火舞表演與練習。', en: 'Records of fire dance performances and practice.' },
                tags: ['PERFORMANCE', 'PRACTICE'],
            },
            {
                label: 'FIRE 02 / GALLERY',
                title: { zh: '照片與影片', en: 'Photos & Videos' },
                to: '/fire-dance#photos',
                text: { zh: '火光下的瞬間，照片與影片都放在這裡。', en: 'Moments in the firelight, in photos and videos.' },
                tags: ['PHOTO', 'VIDEO'],
            },
        ],
    },
    {
        id: 'coding',
        title: { zh: '程式解題', en: 'PROBLEM SOLVING' },
        cards: [
            {
                label: 'CPE / ARCHIVE',
                title: { zh: 'CPE 歷屆題目', en: 'CPE Archive' },
                to: '/code/cpe',
                text: { zh: '整理歷屆 CPE 題目、解題思路與實作紀錄，持續累積自己的題庫。', en: 'A growing archive of CPE problems, solutions, and implementation notes.' },
                tags: ['CPE', 'ALGORITHM', 'C++'],
            },
            {
                label: 'APCS / PRACTICE',
                title: 'APCS',
                to: '/code/apcs',
                text: { zh: '整理 APCS 檢定的歷屆題目、實作題與準備過程。', en: 'APCS past questions, implementation tasks, and preparation notes.' },
                tags: ['APCS', 'C++', 'IMPLEMENTATION'],
            },
            {
                label: 'LEETCODE / DAILY',
                title: 'LeetCode',
                to: '/code/leetcode',
                text: { zh: '記錄每日練習、演算法分類與不同解法之間的思考。', en: 'Daily practice, algorithm topics, and reflections on different solutions.' },
                tags: ['LEETCODE', 'ALGORITHM'],
            },
            {
                label: 'ZEROJUDGE / ARCHIVE',
                title: 'ZeroJudge',
                to: '/code/zerojudge',
                text: { zh: '收集 ZeroJudge 題目解法，整理從基礎語法到進階演算法的練習。', en: 'Solutions and practice records from basic syntax to advanced algorithms.' },
                tags: ['ZEROJUDGE', 'PROBLEM SOLVING'],
            },
        ],
    },
    {
        id: 'circuits',
        title: { zh: '電子電路設計', en: 'CIRCUIT DESIGN' },
        cards: [
            {
                label: 'CIRCUIT / DESIGN',
                title: { zh: '電路設計', en: 'Circuit Design' },
                to: '/circuits/circuit',
                text: { zh: '從需求分析、電路規劃到實際測試，記錄電子電路的設計過程。', en: 'Documenting circuit design from requirements and planning to hands-on testing.' },
                tags: ['SCHEMATIC', 'PCB'],
            },
            {
                label: 'DIGITAL / LOGIC',
                title: { zh: '數位電子', en: 'Digital Electronics' },
                to: '/circuits/digital',
                text: { zh: '整理邏輯閘、數位電路與控制訊號的實作練習與測量結果。', en: 'Digital logic, circuits, control signals, and measurement results.' },
                tags: ['DIGITAL LOGIC', 'TESTING'],
            },
            {
                label: 'HARDWARE / SYSTEM',
                title: { zh: '硬體整合', en: 'Hardware Integration' },
                to: '/circuits/hardware',
                text: { zh: '將微控制器、感測器與周邊模組整合，讓電路真正完成預期功能。', en: 'Integrating microcontrollers, sensors, and peripherals into working systems.' },
                tags: ['MICROCONTROLLER', 'EMBEDDED'],
            },
        ],
    },
    {
        id: 'security',
        title: { zh: '從零開始學習資安', en: 'LEARNING CYBERSECURITY' },
        cards: [
            {
                label: 'NETWORK / WEB',
                title: { zh: '網路與 Web 安全', en: 'Web Security' },
                to: '/security/web',
                text: COMING_SOON,
                tags: ['NETWORK', 'OWASP'],
            },
            {
                label: 'PRACTICE / NOTES',
                title: { zh: '實作與學習紀錄', en: 'Practice & Notes' },
                to: '/security/notes',
                text: COMING_SOON,
                tags: ['CTF', 'LAB'],
            },
        ],
    },
];

export const contact = {
    title: { zh: '聯絡方式', en: 'CONTACT' },
    heading: { zh: '落墨有聲，期待思想的交鋒。', en: 'Let ideas leave a mark. I welcome meaningful exchanges.' },
    text: { zh: '無論是專案合作、技術研討交流，皆歡迎隨時聯絡。', en: 'For project collaboration or technical exchange, feel free to get in touch.' },
    email: 'sanxian4348@gmail.com',
    socials: [
        { name: 'GitHub', url: 'https://github.com/sanxian-4348' },
        { name: 'Instagram', url: 'https://www.instagram.com/11_sanxian/' },
        { name: 'Discord', url: 'https://discord.gg/BeRxwhkfZ' },
    ],
};
