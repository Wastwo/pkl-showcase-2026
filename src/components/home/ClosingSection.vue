<script setup>
import { conclusion, motto } from '@/data/home.js';
import { projects } from '@/data/projects.js';
import ArrowLink from '@/components/ui/ArrowLink.vue';
</script>

<template>
    <section id="penutup" class="py-14 md:py-20" aria-labelledby="conclusion-title">
        <div class="on-dark relative isolate wrap overflow-hidden rounded-panel bg-linear-to-b from-[#111] to-ink px-4 py-18 text-center text-paper md:px-10 md:py-20.5" data-aos="fade-up">
            <span class="absolute inset-0 -z-1 bg-grid mask-[radial-gradient(70%_75%,#000,transparent)]" aria-hidden="true"></span>
            <h2 class="font-mono text-label text-brand-200 uppercase">Motto</h2>
            <blockquote class="relative mx-4 mt-10 max-w-[36ch] font-display text-quote font-medium tracking-tight text-balance md:mx-auto">
                <span class="absolute top-[-0.2em] left-[-0.7em] text-[1.6em] leading-none font-light text-paper/30" aria-hidden="true">&ldquo;</span>{{ motto.quote
                }}<span class="absolute right-[-0.7em] bottom-[-0.6em] text-[1.6em] leading-none font-light text-paper/30" aria-hidden="true">&rdquo;</span>
            </blockquote>
            <p class="mt-6 font-mono text-[13px] tracking-[0.16em] text-paper/60 uppercase">
                <cite class="not-italic">{{ motto.source }}</cite>
            </p>
            <div class="mt-4 inline-flex items-center gap-2.5 rounded-full bg-white p-1.5 pr-4 text-ink shadow-sm">
                <span class="inline-flex size-7 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-white" aria-hidden="true">{{ motto.initials }}</span>
                <span class="text-[15px] font-semibold whitespace-nowrap">{{ motto.author }}</span>
            </div>
        </div>

        <div class="wrap mt-20 flex flex-col items-center text-center md:mt-28" data-aos="fade-up">
            <h2 id="conclusion-title" class="font-mono text-label text-muted uppercase">Kesimpulan</h2>
            <p class="mt-8 max-w-[40ch] font-display text-statement font-medium tracking-tight text-pretty md:max-w-[31ch]">
                {{ conclusion.statement.before }}<span class="text-brand md:whitespace-nowrap">{{ conclusion.statement.highlight }}</span
                >{{ conclusion.statement.after }}
            </p>
            <p class="mt-8 max-w-[56ch] text-base leading-relaxed text-pretty text-muted">{{ conclusion.thanks }}</p>
            <ArrowLink class="mt-6" href="#proyek">Lihat {{ projects.length }} Proyek PKL</ArrowLink>
        </div>
    </section>
</template>
