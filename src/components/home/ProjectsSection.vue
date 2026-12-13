<script setup>
import { projectsIntro } from '@/data/home.js';
import { projects } from '@/data/projects.js';
import ProjectCard from '@/components/project/ProjectCard.vue';
import SectionHeader from '@/components/ui/SectionHeader.vue';

const getRevealDelay = index => (index === 2 ? 100 : 0);
</script>

<template>
    <section id="proyek" class="py-14 md:py-20" aria-labelledby="proyek-title">
        <div class="wrap">
            <SectionHeader id="proyek-title" title="Tiga proyek selama PKL." split data-aos="fade-up">
                {{ projectsIntro.before }}<em>{{ projectsIntro.highlight }}</em
                >{{ projectsIntro.after }}
            </SectionHeader>

            <ul class="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-10" role="list">
                <ProjectCard v-for="(project, index) in projects" :key="project.slug" :project="project" :reveal-delay="getRevealDelay(index)" />
            </ul>
        </div>
    </section>
</template>
