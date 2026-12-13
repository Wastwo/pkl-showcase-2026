<script setup>
import { techStack, techStackIntro } from '@/data/home.js';
import { toTwoDigits } from '@/utils/format.js';
import SectionHeader from '@/components/ui/SectionHeader.vue';
</script>

<template>
    <section id="tech-stack" class="py-14 md:py-20" aria-labelledby="tech-stack-title">
        <div class="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <SectionHeader id="tech-stack-title" title="Tech stack sehari-hari." data-aos="fade-up">{{ techStackIntro }}</SectionHeader>

            <ol class="border-b border-line" role="list" data-aos="fade-up" data-aos-delay="100">
                <li
                    v-for="(tool, index) in techStack"
                    :key="tool.name"
                    class="group grid grid-cols-[36px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 border-t border-line px-2 py-4.5 transition-colors duration-300 hover:bg-white md:grid-cols-[48px_minmax(0,1fr)_auto] md:px-4 md:py-5.5"
                >
                    <span class="row-span-2 font-mono text-xs tracking-label text-accent md:row-span-1" aria-hidden="true">{{ toTwoDigits(index + 1) }}</span>
                    <h3 class="font-display text-[26px] leading-[1.1] font-medium tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:text-[34px]">
                        {{ tool.name }}
                    </h3>
                    <p class="text-[15px] text-muted transition-colors duration-300 group-hover:text-ink md:text-right">{{ tool.note }}</p>
                </li>
            </ol>
        </div>
    </section>
</template>
