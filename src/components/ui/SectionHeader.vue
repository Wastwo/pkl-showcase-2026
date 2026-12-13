<script setup>
defineProps({
    id: { type: String, required: true },
    title: { type: String, required: true },
    split: Boolean,
});
</script>

<template>
    <div :class="split && 'grid gap-6 md:grid-cols-2 md:items-end md:gap-10'">
        <h2 :id="id" class="max-w-[16ch] font-display text-h2-sm font-medium tracking-display text-balance md:text-h2">{{ title }}</h2>
        <p v-if="$slots.default" class="max-w-[46ch] text-lg leading-[1.55] text-pretty text-muted" :class="split ? 'md:justify-self-end' : 'mt-6'"><slot /></p>
    </div>
</template>
