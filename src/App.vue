<template>
    <a href="#konten" class="sr-only z-80 rounded-btn bg-brand px-4 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4">Lewati ke konten</a>
    <RouterView :key="$route.path" />
</template>
