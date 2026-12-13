import { onBeforeUnmount, onMounted, ref } from 'vue';

export function useScrollSpy(sectionIds) {
    const activeId = ref(sectionIds[0]);
    let observer;

    onMounted(() => {
        observer = new IntersectionObserver(
            entries => {
                const visibleEntry = entries.find(entry => entry.isIntersecting);
                if (visibleEntry) activeId.value = visibleEntry.target.id;
            },
            { rootMargin: '-35% 0px -65% 0px' }
        );
        for (const id of sectionIds) {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        }
    });

    onBeforeUnmount(() => observer?.disconnect());

    return activeId;
}
