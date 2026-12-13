<script setup>
import { computed } from 'vue';
import { getScreenshotAttrs } from '@/utils/screenshot.js';
import IconArrow from '@/components/icons/IconArrow.vue';

const props = defineProps({
    project: { type: Object, required: true },
    revealDelay: { type: Number, default: 0 },
});

const isWide = computed(() => Boolean(props.project.card.wide));

const SCREENSHOT_SIZES = '(min-width: 1240px) 369px, (min-width: 768px) 34vw, 42vw';

const sheetBaseClasses =
    'absolute aspect-16/10 h-auto w-[42cqw] rounded-[clamp(8px,1.6cqw,12px)] border-[clamp(3px,0.9cqw,6px)] border-white bg-white object-cover object-top shadow-[0_14px_30px_-12px_rgba(0,0,0,0.12)]';

const sheets = computed(() => [
    {
        variant: 'scroll',
        classes: [sheetBaseClasses, 'top-[17cqw] left-[18cqw] -rotate-7', isWide.value && 'md:top-[7.6cqw] md:left-[38.4cqw] md:w-[45cqw] md:-rotate-6'],
    },
    {
        variant: 'desktop',
        classes: [sheetBaseClasses, 'top-[14cqw] left-[38cqw] z-1 rotate-3', isWide.value && 'md:top-[2.4cqw] md:left-[54.3cqw] md:w-[45cqw]'],
    },
]);
</script>

<template>
    <li :class="isWide && 'md:col-span-full'" data-aos="fade-up" :data-aos-delay="revealDelay || null">
        <RouterLink
            class="group @container relative isolate block aspect-5/4 overflow-hidden rounded-plate bg-plate text-ink transition-transform duration-200 ease-out focus-visible:outline-offset-4 active:scale-98"
            :class="isWide && 'md:aspect-[2.2/1] md:content-center'"
            :to="`/proyek/${project.slug}`"
        >
            <div class="absolute inset-0" :class="isWide && 'md:@container md:relative md:inset-auto md:mx-auto md:aspect-100/44 md:w-full md:max-w-[min(820px,75cqw)]'">
                <span
                    class="absolute top-[25cqw] left-[18cqw] h-[34cqw] w-[64cqw] rounded-[clamp(12px,3cqw,20px)] bg-plate-deep"
                    :class="isWide && 'md:top-[2.4cqw] md:left-[4cqw] md:h-[37cqw] md:w-[53cqw]'"
                    aria-hidden="true"
                ></span>
                <span
                    class="absolute bottom-[8cqw] left-[17cqw] h-[25cqw] w-[66cqw] rounded-[28px] shadow-card transition-shadow duration-500 ease-out group-hover:shadow-card-hover"
                    :class="isWide && 'md:bottom-[1.3cqw] md:left-[1.3cqw] md:h-[22.5cqw] md:w-[55.6cqw]'"
                    aria-hidden="true"
                ></span>

                <div class="absolute inset-0 z-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5">
                    <img
                        v-for="sheet in sheets"
                        :key="sheet.variant"
                        :class="sheet.classes"
                        v-bind="getScreenshotAttrs(project.slug, sheet.variant, SCREENSHOT_SIZES, { loading: 'lazy', decoding: 'async' })"
                        alt=""
                    />
                </div>

                <div
                    class="absolute bottom-[7cqw] left-[14cqw] z-2 h-[44cqw] w-[72cqw] bg-white/92 mask-[url(/assets/images/card/folder-panel.svg)] mask-size-[100%_100%] mask-no-repeat px-[5cqw] pt-[6.5cqw] backdrop-blur-md backdrop-saturate-140"
                    :class="isWide && 'md:bottom-0 md:left-0 md:h-[37cqw] md:w-[61cqw] md:px-[4.6cqw] md:pt-[6cqw]'"
                >
                    <span
                        class="pointer-events-none absolute inset-0 bg-linear-to-b from-white/85 to-white/0 to-45% mask-[url(/assets/images/card/folder-panel-edge.svg)] mask-size-[100%_100%] mask-no-repeat"
                        aria-hidden="true"
                    ></span>
                    <h3 class="font-display text-[clamp(15px,3.4cqw,22px)] leading-[1.2] font-semibold tracking-[-0.01em] text-balance" :class="isWide && 'md:text-[clamp(20px,3.2cqw,30px)]'">
                        {{ project.title }}
                    </h3>
                    <p class="mt-0.5 text-[clamp(12px,2.4cqw,15px)] leading-[1.35] text-balance text-ink-soft">{{ project.card.subtitle }}</p>
                    <p class="absolute bottom-[8%] left-[6.5%] font-mono text-[clamp(10px,2cqw,12px)] leading-none text-ink-soft">{{ project.card.meta }}</p>
                    <span
                        class="absolute right-[4.5%] bottom-[7%] grid aspect-square w-[clamp(40px,9.4cqw,56px)] place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-out group-hover:-rotate-45 group-focus-visible:-rotate-45"
                        aria-hidden="true"
                        ><IconArrow class="size-2/5"
                    /></span>
                </div>
            </div>
        </RouterLink>
    </li>
</template>
