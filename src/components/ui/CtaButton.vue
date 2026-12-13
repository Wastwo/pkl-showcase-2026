<script setup>
import ExternalLink from '@/components/ui/ExternalLink.vue';
import IconArrow from '@/components/icons/IconArrow.vue';

defineProps({
    small: Boolean,
    external: Boolean,
});

const segmentClasses = 'inline-flex items-center justify-center rounded-full bg-accent shadow-accent transition-[translate,background-color] duration-450 ease-out group-hover:bg-brand';
</script>

<template>
    <component :is="external ? ExternalLink : 'a'" class="group inline-flex flex-none gap-1 rounded-full text-white">
        <span :class="[segmentClasses, small ? 'h-11 px-4 text-[15px] font-medium' : 'h-14 px-7 text-base font-medium', 'group-hover:-translate-x-0.5']"><slot /></span>
        <span :class="[segmentClasses, small ? 'size-11' : 'size-14', 'group-hover:translate-x-0.5']" aria-hidden="true">
            <IconArrow class="size-5 transition-transform duration-450 ease-out group-hover:-rotate-45" />
        </span>
    </component>
</template>
