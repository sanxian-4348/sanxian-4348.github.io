import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import DirectoryView from './views/DirectoryView.vue';
import ProblemView from './views/ProblemView.vue';
import ActivityView from './views/ActivityView.vue';
import FireDanceView from './views/FireDanceView.vue';
import NotFoundView from './views/NotFoundView.vue';
import { directories } from './data/directories.js';
import { problems } from './data/problems.js';
import { activities } from './data/activities.js';
import { fireDance } from './data/fireDance.js';

const SITE_TITLE = 'Sanxian - Ink & Code';

// 每一筆資料自動變成一個頁面
const pageRoutes = (pages, component) =>
    Object.entries(pages).map(([path, page]) => ({
        path,
        component,
        props: { page },
        meta: { title: `${page.pageTitle} - Sanxian` },
    }));

// 舊版 .html 網址 → 新網址，避免外部連結失效
const legacy = {
    '/public/project/project01/project_helloworld.html': '/projects/software',
    '/public/project/project02/project_b001.html': '/projects/hardware',
    '/public/world/world01/world_a001.html': '/life/activities',
    '/public/world/world02/world_a002.html': '/life/gatherings',
    '/public/world/world01/data/g0vsummit.html': '/life/activities/g0v-summit-2026',
    '/public/world/world01/data/2026scistcamp.html': '/life/activities/scist-camp-2026',
    '/public/world/world01/data/2025.html': '/life/activities/industrial-skills-2025',
    '/public/world/world01/data/2025-1.html': '/life/activities/national-skills-55',
    '/public/code/cpe/cpe01.html': '/code/cpe',
    '/public/code/apcs/a001.html': '/code/apcs',
    '/public/code/apcs/b964.html': '/code/apcs/b964',
    '/public/code/apcs/p918.html': '/code/apcs/p918',
    '/public/code/leetcode/leetcode01.html': '/code/leetcode',
    '/public/code/zerojudge/zerojudge01.html': '/code/zerojudge',
    '/public/elctronic/circuit/circuit01.html': '/circuits/circuit',
    '/public/elctronic/digital/digital01.html': '/circuits/digital',
    '/public/elctronic/hardware/hardware01.html': '/circuits/hardware',
    '/public/cybersecurity/web/web01.html': '/security/web',
    '/public/cybersecurity/notes/note01.html': '/security/notes',
    '/index.html': '/',
};

const routes = [
    { path: '/', component: HomeView, meta: { title: SITE_TITLE } },
    ...pageRoutes(directories, DirectoryView),
    ...pageRoutes(problems, ProblemView),
    ...pageRoutes(activities, ActivityView),
    ...pageRoutes(fireDance, FireDanceView),
    ...Object.entries(legacy).map(([path, redirect]) => ({ path, redirect })),
    { path: '/:pathMatch(.*)*', component: NotFoundView, meta: { title: `找不到頁面 - Sanxian` } },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition;
        if (to.hash) return { el: to.hash, top: 16 };
        return { top: 0 };
    },
});

router.afterEach((to) => {
    document.title = to.meta.title ?? SITE_TITLE;
});

export default router;
