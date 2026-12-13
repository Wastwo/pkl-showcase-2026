import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import { findProject } from '@/data/projects.js';

const NAVBAR_OFFSET = 96;

const defaultMeta = {
    title: document.title,
    description: document.head.querySelector('meta[name="description"]').content,
};

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        {
            path: '/proyek/:slug',
            name: 'project',
            component: () => import('@/views/ProjectDetailView.vue'),
            props: true,
            beforeEnter: to => (findProject(to.params.slug) ? true : { name: 'home', hash: '#proyek' }),
        },
        { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition;
        if (to.hash && from.matched.length && from.path === to.path) return false;
        if (to.hash) return { el: to.hash, top: NAVBAR_OFFSET, behavior: 'instant' };
        return { top: 0, behavior: 'instant' };
    },
});

const setMetaContent = (selector, content) => document.head.querySelector(selector)?.setAttribute('content', content);

router.afterEach(to => {
    const project = to.name === 'project' ? findProject(to.params.slug) : null;
    const title = project ? `${project.title} · Proyek PKL Wastu Kayana` : defaultMeta.title;
    const description = project ? project.summary : defaultMeta.description;

    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
});

export default router;
