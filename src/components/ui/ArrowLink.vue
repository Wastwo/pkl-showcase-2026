<script setup>
import { RouterLink } from 'vue-router';
import IconArrow from '@/components/icons/IconArrow.vue';

defineProps({
    to: [String, Object],
    back: Boolean,
});
</script>

<template>
    <component :is="to ? RouterLink : 'a'" :to="to" class="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-ink">
        <IconArrow v-if="back" direction="left" class="size-4 transition-transform duration-450 ease-out group-hover:-translate-x-1" />
        <slot />
        <IconArrow v-if="!back" class="size-4 transition-transform duration-450 ease-out group-hover:translate-x-1" />
    </component>
</template>
