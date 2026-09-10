<template>
    <section class="min-h-screen w-full" ref="workSection" id="work-section">
        <div class="relative flex py-5 items-center" :class="[visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-3 opacity-0 scale-[0.98]', 'transition-all motion-reduce:transition-none duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]']">
            <h1 class="text-3xl font-bold pr-2 sm:pr-5">💻 Work</h1>
            <div class="flex-grow border-t border-black dark:border-white border-1"></div>
            <a :href="portfolio.archiveLink" class="nav-link pl-2 sm:pl-5 hover:text-link-color focus-visible:text-link-color focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link-color rounded text-right text-sm">Visit Archive</a>
        </div>
        <div :class="['flex flex-col space-y-12 mb-36 stagger-children transition-all motion-reduce:transition-none duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-300', visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-3 opacity-0 scale-[0.98]']">
            <template v-if="projInitial">
                <WorkUnit
                    v-for="(project, index) in projInitial"
                    :key="index"
                    :project="project"
                    :style="{ '--i': index }"
                />
            </template>

            <WorkUnit
                v-if="showMore"
                v-for="(project, index) in content"
                :key="index" :project="project"
                :style="{ '--i': index }"
            />

            <button v-show="showPreview" @click="toggleShowMore" class="w-52 py-2 px-6 mx-auto mt-10 rounded-md bg-transparent border border-button-color text-button-color shadow-sm shadow-button-color transition-all ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-button-color hover:text-white hover:-translate-y-0.5 focus:bg-button-color focus:text-white active:scale-95 duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-button-color">
                {{ showMore ? "Show Less" : "Show More" }}
            </button>
        </div>
    </section>
</template>
<script setup>
import { ref, computed } from 'vue'
import WorkUnit from '../components/WorkUnit.vue'
import { useRouter } from 'vue-router';
import portfolio from '../portfolio';
import { onIntersect } from '../composables/onIntersect';

const router = useRouter()

const props = defineProps({
    content: Object,
    transitions: Object
})

const showPreview = computed(() => props.content.length > 3)
const showMore = ref(false)
const projInitial = computed(() => showPreview.value ? props.content.slice(0, 3) : props.content)

const workSection = ref(null)
const visible = props.transitions.active && window.matchMedia('(prefers-reduced-motion: no-preference)').matches 
  ? onIntersect(workSection, !!props.transitions.showOnce, { threshold: props.transitions.thresholdOption }) 
  : true

const toggleShowMore = () => {
    showMore.value = !showMore.value
    if (!showMore.value) router.push('/#work-section')
}
</script>