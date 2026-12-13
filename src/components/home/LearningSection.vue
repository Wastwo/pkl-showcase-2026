<script setup>
import { learningIntro, learningPoints } from '@/data/home.js';
import { toTwoDigits } from '@/utils/format.js';
import SectionHeader from '@/components/ui/SectionHeader.vue';
</script>

<template>
    <section id="pembelajaran" class="py-14 md:py-20" aria-labelledby="pembelajaran-title">
        <div class="wrap">
            <SectionHeader id="pembelajaran-title" title="Yang saya pelajari selama PKL." data-aos="fade-up">
                {{ learningIntro.before }}<span class="whitespace-nowrap">{{ learningIntro.highlight }}</span
                >{{ learningIntro.after }}
            </SectionHeader>

            <ol class="mt-12 grid divide-y divide-line border-y border-line md:mt-16 lg:grid-cols-4 lg:divide-x lg:divide-y-0" role="list" data-aos="fade-up">
                <li v-for="(point, index) in learningPoints" :key="point.title" class="group py-8 transition-colors duration-300 hover:bg-white sm:px-6 lg:px-7">
                    <p class="flex items-center justify-between gap-4 font-mono text-xs tracking-label-wide uppercase">
                        <span class="text-accent" aria-hidden="true">{{ toTwoDigits(index + 1) }}</span>
                        <span class="text-muted">{{ point.category }}</span>
                    </p>
                    <h3 class="mt-8 font-display text-[22px] leading-tight font-medium tracking-[-0.02em] text-balance transition-transform duration-300 ease-out group-hover:translate-x-1 md:mt-10">
                        {{ point.title }}
                    </h3>
                    <p class="mt-4 text-base leading-relaxed text-pretty text-ink-soft">{{ point.description }}</p>
                </li>
            </ol>
        </div>
    </section>
</template>
