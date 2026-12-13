<script setup>
import { companyIntro, companyMeta } from '@/data/home.js';
import DarkPlate from '@/components/ui/DarkPlate.vue';
import MetaList from '@/components/ui/MetaList.vue';

const cornerMarks = [
    'top-0 left-0 border-t border-l group-hover:-translate-x-0.5 group-hover:-translate-y-0.5',
    'top-0 right-0 border-t border-r group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
    'bottom-0 left-0 border-b border-l group-hover:-translate-x-0.5 group-hover:translate-y-0.5',
    'bottom-0 right-0 border-b border-r group-hover:translate-x-0.5 group-hover:translate-y-0.5',
];
</script>

<template>
    <section id="perusahaan" class="py-14 md:py-20" aria-labelledby="perusahaan-title">
        <div class="wrap" data-aos="fade-up">
            <DarkPlate class="p-7 sm:p-10 lg:p-12">
                <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <figure class="relative flex min-h-52.5 flex-col items-center justify-center text-center lg:col-span-5 lg:min-h-75">
                        <span class="absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" aria-hidden="true">
                            <span class="absolute inset-0 bg-grid"></span>
                            <span
                                class="absolute top-1/2 left-1/2 size-[min(70%,240px)] -translate-1/2 rounded-full bg-accent/30 opacity-60 blur-3xl transition-opacity duration-500 ease-out group-hover:opacity-100"
                            ></span>
                        </span>

                        <div class="relative grid place-items-center">
                            <div class="relative p-7 sm:p-8">
                                <span
                                    v-for="mark in cornerMarks"
                                    :key="mark"
                                    :class="mark"
                                    class="absolute size-4 border-white/25 transition-[translate,border-color] duration-500 ease-out group-hover:border-accent/70"
                                    aria-hidden="true"
                                ></span>
                                <img
                                    loading="lazy"
                                    decoding="async"
                                    src="/assets/images/sbx-logo.webp"
                                    alt="Logo SBX ONE STUDIO"
                                    width="1597"
                                    height="1409"
                                    class="h-auto w-24 object-contain drop-shadow-[0_0_28px_rgb(0_102_255/0.45)] transition-transform duration-500 ease-out [image-rendering:pixelated] group-hover:scale-105 sm:w-32 lg:w-40"
                                />
                            </div>
                        </div>

                        <figcaption class="relative mt-5 flex flex-col items-center gap-1 font-mono text-[11px] tracking-widest text-white/50 uppercase">
                            <span>SBX ONE STUDIO</span>
                            <span>EST. 2024</span>
                        </figcaption>
                    </figure>

                    <div class="lg:col-span-7">
                        <h2 id="perusahaan-title" class="font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Mengenal SBX&nbsp;ONE&nbsp;STUDIO.</h2>
                        <p class="mt-4 text-base leading-relaxed text-pretty text-white/75">{{ companyIntro }}</p>
                        <MetaList :items="companyMeta" dark class="mt-8" />
                    </div>
                </div>
            </DarkPlate>
        </div>
    </section>
</template>
