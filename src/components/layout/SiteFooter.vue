<script setup>
import { externalUrls, navLinks } from '@/data/home.js';
import { findProject } from '@/data/projects.js';
import ExternalLink from '@/components/ui/ExternalLink.vue';
import IconArrow from '@/components/icons/IconArrow.vue';

const externalLinks = [
    { href: externalUrls.githubProfile, label: 'GitHub Wastwo' },
    { href: externalUrls.githubOrganization, label: 'GitHub SBX-One' },
    { href: findProject('shopping-cart').demoUrl, label: 'Demo Shopping Cart' },
];
const currentYear = new Date().getFullYear();
const footerNavLinks = navLinks.filter(link => link.id !== 'beranda');

const underlineClasses =
    'relative after:absolute after:inset-x-0 after:-bottom-[3px] after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-400 after:ease-out group-hover:after:origin-left group-hover:after:scale-x-100';
const labelClasses = 'font-mono text-label font-medium tracking-label-wide uppercase';
</script>

<template>
    <footer class="on-dark relative isolate overflow-hidden bg-ink pt-18 pb-6 text-paper">
        <span class="absolute inset-0 -z-1 bg-grid mask-[linear-gradient(#000,rgb(0_0_0/0.35))]" aria-hidden="true"></span>
        <div class="wrap">
            <div class="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
                <div class="col-span-full flex flex-col gap-3.5 lg:col-auto">
                    <img loading="lazy" decoding="async" src="/assets/images/sbx-logo-96.webp" alt="SBX ONE STUDIO" width="96" height="85" class="size-11 object-contain" />
                    <p :class="labelClasses">Wastu Kayana · Frontend Developer Intern</p>
                    <p :class="labelClasses" class="text-paper/60">©{{ currentYear }}</p>
                </div>
                <nav aria-labelledby="footer-nav-label">
                    <p id="footer-nav-label" :class="labelClasses" class="text-paper/60">Navigasi</p>
                    <ul class="mt-2.5 grid gap-0.5" role="list">
                        <li v-for="link in footerNavLinks" :key="link.id">
                            <a class="group inline-flex min-h-8 items-center text-[15px] leading-[1.2] font-medium text-paper" :href="`#${link.id}`"
                                ><span :class="underlineClasses">{{ link.label }}</span></a
                            >
                        </li>
                    </ul>
                </nav>
                <div>
                    <p id="footer-links-label" :class="labelClasses" class="text-paper/60">Tautan</p>
                    <ul class="mt-2.5 grid gap-0.5" role="list" aria-labelledby="footer-links-label">
                        <li v-for="link in externalLinks" :key="link.href">
                            <ExternalLink class="group inline-flex min-h-8 items-center gap-1.5 text-[15px] leading-[1.2] font-medium text-paper" :href="link.href"
                                ><span :class="underlineClasses" class="whitespace-nowrap">{{ link.label }}</span
                                ><IconArrow
                                    class="size-3.5 -rotate-45 opacity-60 transition-[translate,opacity] duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                    aria-hidden="true"
                                /></ExternalLink
                            >
                        </li>
                    </ul>
                </div>
                <div class="text-[15px] leading-normal font-medium">
                    <p :class="labelClasses" class="text-paper/60">Instansi</p>
                    <p class="mt-3 text-balance">SMK TI Bali Global Denpasar</p>
                    <p class="text-paper/60">Sekolah asal</p>
                    <p class="mt-3">SBX ONE STUDIO</p>
                    <p class="text-paper/60">Tempat PKL</p>
                </div>
            </div>

            <div class="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-paper/14 pt-3">
                <p :class="labelClasses">PKL 2026 · SBX ONE STUDIO</p>
                <a href="#top" :class="labelClasses" class="group inline-flex min-h-11 items-center gap-1.5 text-paper">
                    Kembali ke atas
                    <IconArrow class="size-3.5 -rotate-90 opacity-60 transition-[translate,opacity] duration-300 ease-out group-hover:-translate-y-0.75 group-hover:opacity-100" aria-hidden="true" />
                </a>
            </div>
        </div>
    </footer>
</template>
