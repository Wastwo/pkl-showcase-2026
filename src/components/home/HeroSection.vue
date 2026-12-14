<script setup>
import { heroIntro } from '@/data/home.js';
import { projects } from '@/data/projects.js';
import { toTwoDigits } from '@/utils/format.js';
import { getScreenshotAttrs } from '@/utils/screenshot.js';
import ArrowLink from '@/components/ui/ArrowLink.vue';
import CtaButton from '@/components/ui/CtaButton.vue';
import IconArrow from '@/components/icons/IconArrow.vue';

const sideCardClasses = 'md:w-[35%] md:translate-y-4 md:z-10 md:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.12)]';
const cardPlacementClasses = [
    'md:order-2 md:w-[38%] md:z-20 md:rotate-0 md:border-black/15 md:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.2)]',
    `md:order-1 md:-rotate-2 ${sideCardClasses}`,
    `md:order-3 md:rotate-2 ${sideCardClasses}`,
];

const SCREENSHOT_SIZES = '(min-width: 1064px) 390px, (min-width: 768px) 37vw, 80vw';
const getCardImageAttrs = (slug, index) => getScreenshotAttrs(slug, 'desktop', SCREENSHOT_SIZES, index === 0 ? { fetchpriority: 'high' } : { decoding: 'async' });
</script>

<template>
    <section id="beranda" class="pt-10 pb-14 md:pb-20 lg:pt-16" aria-labelledby="beranda-title">
        <div class="wrap text-center">
            <h1 id="beranda-title" class="font-display text-[clamp(38px,10vw,56px)] leading-[1.04] font-medium tracking-display text-balance md:text-hero" data-aos="fade-up">
                Praktik Kerja Lapangan di
                <span
                    class="rounded-[0.08em] bg-linear-90 from-accent/0 via-accent/8 via-45% to-accent/16 bg-size-[100%_84%] bg-position-[0_70%] bg-no-repeat px-[0.1em] whitespace-nowrap text-brand-deep"
                    >SBX ONE STUDIO</span
                >
            </h1>
        </div>

        <nav
            class="mx-auto mt-10 flex max-w-5xl snap-x snap-mandatory scrollbar-none gap-4 overflow-x-auto px-6 pt-2 pb-2 md:mt-14 md:snap-none md:items-center md:justify-center md:gap-0 md:-space-x-4 md:overflow-visible md:px-5 md:pb-6 lg:-space-x-6 [&::-webkit-scrollbar]:hidden"
            aria-label="Tiga proyek PKL"
        >
            <RouterLink
                v-for="(project, index) in projects"
                :key="project.slug"
                :to="`/proyek/${project.slug}`"
                :aria-label="`Lihat proyek ${project.title}`"
                class="group relative block w-[82%] shrink-0 snap-center rounded-2xl border border-black/10 bg-white p-1.5 shadow-soft transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:z-30 md:hover:z-30 md:hover:-translate-y-2.5 md:hover:scale-[1.03] md:hover:rotate-0 md:hover:border-black/20 md:hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.22)]"
                :class="cardPlacementClasses[index]"
            >
                <img v-bind="getCardImageAttrs(project.slug, index)" :alt="`Tampilan ${project.title}`" class="aspect-16/10 w-full rounded-xl bg-plate object-cover object-top" />
                <span
                    class="absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-full bg-ink/90 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:translate-y-1 md:opacity-0"
                    aria-hidden="true"
                >
                    <span class="font-mono text-white/60">{{ toTwoDigits(index + 1) }}</span>
                    {{ project.title }}
                    <IconArrow class="size-3.5 -rotate-45" aria-hidden="true" />
                </span>
            </RouterLink>
        </nav>

        <div class="wrap mt-10 flex flex-col items-center text-center md:mt-12" data-aos="fade-up">
            <p class="max-w-[52ch] text-lg leading-[1.55] text-pretty text-muted">{{ heroIntro }}</p>
            <div class="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
                <CtaButton href="#proyek">Lihat Proyek</CtaButton>
                <ArrowLink href="#profil">Tentang saya</ArrowLink>
            </div>
        </div>
    </section>
</template>
