<script setup>
import { navLinks } from '@/data/home.js';
import { useScrollSpy } from '@/composables/useScrollSpy.js';
import SiteNav from '@/components/layout/SiteNav.vue';
import SiteFooter from '@/components/layout/SiteFooter.vue';
import HeroSection from '@/components/home/HeroSection.vue';
import ProfileSection from '@/components/home/ProfileSection.vue';
import CompanySection from '@/components/home/CompanySection.vue';
import ProjectsSection from '@/components/home/ProjectsSection.vue';
import TechStackSection from '@/components/home/TechStackSection.vue';
import LearningSection from '@/components/home/LearningSection.vue';
import ClosingSection from '@/components/home/ClosingSection.vue';

const activeSectionId = useScrollSpy(navLinks.map(link => link.id));
</script>

<template>
    <SiteNav :active-section-id="activeSectionId" />
    <main id="konten" class="pt-21">
        <HeroSection />
        <ProfileSection />
        <CompanySection />
        <ProjectsSection />
        <TechStackSection />
        <LearningSection />
        <ClosingSection />
    </main>
    <SiteFooter />
</template>
