<script setup>
import { externalUrls, profileBio, profileCard } from '@/data/home.js';
import IconGithub from '@/components/icons/IconGithub.vue';
import ArrowLink from '@/components/ui/ArrowLink.vue';
import CtaButton from '@/components/ui/CtaButton.vue';
import DarkPlate from '@/components/ui/DarkPlate.vue';
import ExternalLink from '@/components/ui/ExternalLink.vue';
import MetaList from '@/components/ui/MetaList.vue';
</script>

<template>
    <section id="profil" class="py-14 md:py-20" aria-labelledby="profil-title">
        <div class="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
            <div class="flex flex-col items-start gap-6" data-aos="fade-up">
                <h2 id="profil-title" class="font-display text-[clamp(36px,3.9vw,56px)] leading-[1.12] font-medium tracking-display">Halo, saya<br />Wastu Kayana.</h2>
                <p class="font-display text-[clamp(22px,2vw,28px)] leading-[1.2] font-medium tracking-[-0.02em] text-balance text-muted">Frontend Developer Intern di SBX ONE STUDIO</p>
                <p class="max-w-[50ch] text-lg leading-[1.6] text-pretty text-ink-soft">{{ profileBio }}</p>
                <div class="mt-8 flex flex-wrap items-center gap-4">
                    <CtaButton href="#perusahaan">Tentang Perusahaan</CtaButton>
                    <ArrowLink href="#proyek">Lihat proyek saya</ArrowLink>
                    <span class="hidden h-4 w-px bg-black/15 sm:block lg:hidden xl:block" aria-hidden="true"></span>
                    <ExternalLink
                        class="inline-flex items-center gap-2 rounded-full border border-black/15 px-3.5 py-2 text-xs font-medium text-ink/80 transition-colors hover:border-black/30 hover:text-ink"
                        :href="externalUrls.githubProfile"
                        aria-label="GitHub Wastwo (membuka tab baru)"
                    >
                        <IconGithub class="size-4" />
                        GitHub
                    </ExternalLink>
                </div>
            </div>

            <div class="flex justify-center" data-aos="fade-up" data-aos-delay="100">
                <DarkPlate
                    as="article"
                    class="w-full max-w-100 bg-radial-[at_20%_15%] from-accent/12 to-transparent to-55% px-6 pt-5 pb-6 hover:-translate-y-1! sm:px-9"
                    aria-labelledby="id-card-name"
                >
                    <div class="mx-auto h-2 w-12 rounded-full border-b border-white/25 bg-paper shadow-[inset_0_2px_5px_rgba(0,0,0,0.55)]" aria-hidden="true"></div>

                    <header class="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 whitespace-nowrap">
                        <div class="flex items-center gap-2">
                            <img loading="lazy" decoding="async" src="/assets/images/sbx-logo-96.webp" alt="" width="96" height="85" class="size-6 object-contain" />
                            <span class="font-mono text-[11px] font-medium tracking-label uppercase sm:text-label">SBX ONE STUDIO</span>
                        </div>
                        <span class="font-mono text-[11px] tracking-widest text-white/45">2026</span>
                    </header>

                    <div class="mt-7 mb-7">
                        <img
                            loading="lazy"
                            decoding="async"
                            :src="profileCard.avatar"
                            alt="I Made Widya Wastu Kayana"
                            width="80"
                            height="80"
                            class="mb-5 size-20 rounded-2xl bg-white/5 object-cover shadow-md ring-1 ring-white/15"
                        />
                        <h3 id="id-card-name" class="font-display text-[19px] font-semibold tracking-tight whitespace-nowrap text-white sm:text-[21px]">{{ profileCard.name }}</h3>
                        <p class="mt-2.5 flex items-center gap-2 text-sm text-white/75"><span class="size-2 flex-none rounded-full bg-accent" aria-hidden="true"></span>{{ profileCard.role }}</p>
                    </div>

                    <MetaList :items="profileCard.meta" dark />
                </DarkPlate>
            </div>
        </div>
    </section>
</template>
