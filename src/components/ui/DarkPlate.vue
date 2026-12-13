<script setup>
defineProps({ as: { type: String, default: 'div' } });
</script>

<template>
    <component
        :is="as"
        class="group relative isolate rounded-plate bg-ink-deep text-paper shadow-plate ring-1 ring-white/10 transition-[translate,box-shadow] duration-500 ease-out ring-inset after:absolute after:inset-x-0 after:top-full after:h-1.5 hover:-translate-y-1.5 hover:shadow-plate-hover hover:ring-white/25"
    >
        <slot />
        <span
            class="pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-125 from-white/6 via-accent/8 via-40% to-transparent to-65% opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
            aria-hidden="true"
        ></span>
    </component>
</template>
