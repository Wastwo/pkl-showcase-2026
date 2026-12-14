<script setup>
import { computed } from 'vue';
import { findProject, projects } from '@/data/projects.js';
import { toTwoDigits } from '@/utils/format.js';
import { getScreenshotAttrs } from '@/utils/screenshot.js';
import IconArrow from '@/components/icons/IconArrow.vue';
import IconGithub from '@/components/icons/IconGithub.vue';
import ArrowLink from '@/components/ui/ArrowLink.vue';
import CtaButton from '@/components/ui/CtaButton.vue';
import ExternalLink from '@/components/ui/ExternalLink.vue';

const props = defineProps({ slug: { type: String, required: true } });

const project = computed(() => findProject(props.slug));
const projectNumber = computed(() => projects.indexOf(project.value) + 1);

const backToProjects = { path: '/', hash: '#proyek' };

const SCREENSHOT_SIZES = '(min-width: 1240px) 1200px, calc(100vw - 40px)';
</script>

<template>
    <header class="wrap flex min-h-16 items-center justify-between gap-4 border-b border-black/10">
        <ArrowLink :to="backToProjects" back>Kembali ke Proyek</ArrowLink>
        <p class="font-mono text-label text-muted uppercase">{{ toTwoDigits(projectNumber) }} / {{ toTwoDigits(projects.length) }}</p>
    </header>

    <main id="konten">
        <section class="wrap pt-14 pb-12 lg:pt-20 lg:pb-14" aria-labelledby="project-title">
            <div class="max-w-3xl">
                <h1 id="project-title" data-aos="fade-up" class="font-display text-[clamp(40px,7vw,84px)] leading-none font-medium tracking-display text-balance">{{ project.title }}</h1>
                <p class="mt-4 font-display text-[clamp(20px,2vw,26px)] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-muted" data-aos="fade-up" data-aos-delay="50">
                    {{ project.tagline }}
                </p>
                <p class="mt-5 max-w-[62ch] text-lg leading-[1.65] text-pretty text-ink-soft" data-aos="fade-up" data-aos-delay="100">{{ project.summary }}</p>
                <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" data-aos="fade-up" data-aos-delay="150">
                    <CtaButton :href="project.demoUrl" external>Live Demo (Vercel)</CtaButton>
                    <ExternalLink v-if="!project.repoPrivate" :href="project.repoUrl" class="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-ink">
                        <IconGithub class="size-4" />Source Code (GitHub)
                    </ExternalLink>
                </div>
            </div>
        </section>

        <figure class="wrap overflow-hidden rounded-card border border-line bg-white shadow-card" data-aos="fade-up">
            <div class="flex gap-1.5 border-b border-line bg-plate px-3.5 py-3" aria-hidden="true"><span v-for="dot in 3" :key="dot" class="size-2.5 rounded-full bg-[#d5d8d5]"></span></div>
            <img
                v-bind="getScreenshotAttrs(project.slug, 'desktop', SCREENSHOT_SIZES, { fetchpriority: 'high' })"
                :alt="`Tampilan utama ${project.title}`"
                class="block aspect-16/10 h-auto w-full object-cover object-top"
            />
        </figure>

        <section
            class="wrap mt-16 grid grid-cols-1 items-start gap-6 border-t border-black/10 pt-12 pb-16 md:mt-24 md:grid-cols-12 md:gap-12 md:pt-16 md:pb-24"
            aria-labelledby="project-discussion-title"
            data-aos="fade-up"
        >
            <h2 id="project-discussion-title" class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:col-span-4">Pembahasan.</h2>
            <p class="text-base leading-relaxed text-pretty text-ink/80 sm:text-lg md:col-span-8">{{ project.discussion }}</p>
        </section>
    </main>

    <footer class="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-black/10 py-8">
        <ArrowLink :to="backToProjects" back>Kembali ke Proyek</ArrowLink>
        <a href="#top" class="group inline-flex min-h-11 items-center gap-1.5 font-mono text-xs tracking-wider text-ink/60 uppercase transition-colors hover:text-ink"
            >Kembali ke atas<IconArrow class="size-3.5 -rotate-90 transition-[translate] duration-300 ease-out group-hover:-translate-y-0.75" aria-hidden="true"
        /></a>
    </footer>
</template>
