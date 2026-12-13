<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { navLinks } from '@/data/home.js';
import CtaButton from '@/components/ui/CtaButton.vue';
import IconArrow from '@/components/icons/IconArrow.vue';
import IconClose from '@/components/icons/IconClose.vue';
import IconHome from '@/components/icons/IconHome.vue';
import IconMenu from '@/components/icons/IconMenu.vue';

const props = defineProps({ activeSectionId: String });

const pillClasses = 'relative z-1 flex h-16 flex-none items-center rounded-full bg-ink';

const NECK_PATH = 'M0 16.5A13.4 13.4 0 0 0 20 16.5V47.5A13.4 13.4 0 0 0 0 47.5Z';

const isActive = index => navLinks[index].id === props.activeSectionId;
const showDivider = index => index > 0 && !isActive(index) && !isActive(index - 1);

const isMenuOpen = ref(false);
const menuButton = ref(null);
const menuPanel = ref(null);
const closeMenu = () => (isMenuOpen.value = false);

const onDocumentClick = event => {
    if (isMenuOpen.value && !menuPanel.value.contains(event.target) && !menuButton.value.contains(event.target)) closeMenu();
};
const onKeydown = event => {
    if (event.key !== 'Escape' || !isMenuOpen.value) return;
    closeMenu();
    menuButton.value.focus();
};

onMounted(() => {
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
    <header class="on-dark pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3">
        <nav class="pointer-events-auto flex items-center drop-shadow-nav" aria-label="Navigasi utama">
            <a href="#beranda" :class="[pillClasses, 'w-16 justify-center']" aria-label="Beranda">
                <img src="/assets/images/sbx-logo-96.webp" alt="" width="96" height="85" class="size-8.5 object-contain" />
            </a>
            <svg class="-mx-1 h-16 w-5 flex-none text-ink" viewBox="0 0 20 64" aria-hidden="true"><path :d="NECK_PATH" fill="currentColor" /></svg>

            <div :class="[pillClasses, 'hidden p-1.5 lg:flex']">
                <div class="flex h-full items-center rounded-full border border-paper/14 p-1">
                    <a
                        v-for="(link, index) in navLinks"
                        :key="link.id"
                        :href="`#${link.id}`"
                        class="relative flex h-full items-center gap-2 rounded-full px-4 text-[15px] leading-none font-medium text-paper/70 transition-colors duration-300 ease-out hover:text-paper aria-[current]:bg-paper aria-[current]:text-ink"
                        :aria-current="isActive(index) ? 'location' : null"
                    >
                        <span
                            v-if="index > 0"
                            class="absolute inset-y-[30%] -left-px w-px bg-paper/14 transition-opacity duration-300"
                            :class="!showDivider(index) && 'opacity-0'"
                            aria-hidden="true"
                        ></span>
                        <IconHome v-if="link.id === 'beranda'" class="size-4" />
                        {{ link.label }}
                    </a>
                </div>
            </div>

            <div :class="[pillClasses, 'p-1.5 lg:hidden']">
                <button
                    ref="menuButton"
                    type="button"
                    class="group inline-flex h-full min-h-11 cursor-pointer items-center gap-2 rounded-full border border-paper/14 px-4 text-sm font-semibold text-paper transition-colors hover:bg-paper/6"
                    :aria-expanded="String(isMenuOpen)"
                    aria-controls="menu-panel"
                    @click="isMenuOpen = !isMenuOpen"
                >
                    Menu
                    <IconMenu class="size-4 group-aria-expanded:hidden" />
                    <IconClose class="hidden size-4 group-aria-expanded:block" />
                </button>
            </div>
            <svg class="-mx-1 h-16 w-5 flex-none text-ink" viewBox="0 0 20 64" aria-hidden="true"><path :d="NECK_PATH" fill="currentColor" /></svg>

            <div :class="[pillClasses, 'px-2.5']">
                <CtaButton class="max-sm:hidden" href="#proyek" small>Lihat Proyek</CtaButton>
                <a href="#proyek" class="grid size-11 place-items-center rounded-full bg-accent text-white sm:hidden" aria-label="Lihat Proyek"><IconArrow class="size-4.5" /></a>
            </div>
        </nav>

        <div id="menu-panel" ref="menuPanel" class="pointer-events-auto mt-2 w-[min(366px,100vw-24px)] animate-menu-in rounded-[28px] bg-ink p-3 shadow-nav lg:hidden" :hidden="!isMenuOpen">
            <a
                v-for="(link, index) in navLinks"
                :key="link.id"
                :href="`#${link.id}`"
                class="flex min-h-14 items-center rounded-full px-4 text-xl font-medium text-paper/70 aria-[current]:bg-paper aria-[current]:text-ink"
                :aria-current="isActive(index) ? 'location' : null"
                @click="closeMenu"
                >{{ link.label }}</a
            >
            <p class="mt-2 border-t border-paper/14 px-4 pt-4 pb-1 text-[13px] text-paper/70">PKL Juli–Desember 2026 · SBX ONE STUDIO</p>
        </div>
    </header>
</template>
