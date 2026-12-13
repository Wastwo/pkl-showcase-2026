<script setup>
defineProps({
    items: { type: Array, required: true },
    dark: Boolean,
});
</script>

<template>
    <dl :class="dark ? 'text-[13px]' : 'border-b border-line text-[15px]'">
        <div v-for="item in items" :key="item.term" class="flex items-baseline justify-between gap-6 border-t py-4" :class="dark ? 'border-white/10' : 'border-line'">
            <dt class="font-mono text-label uppercase" :class="dark ? 'text-paper/50' : 'text-muted'">{{ item.term }}</dt>
            <dd class="text-right font-medium">{{ item.value }}</dd>
        </div>
    </dl>
</template>
