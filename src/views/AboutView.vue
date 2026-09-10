<template>
    <section class="min-h-screen w-full" ref="aboutSection" id="about-section">
        <div class="relative flex py-5 items-center" :class="[visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-3 opacity-0 scale-[0.98]', 'transition-all motion-reduce:transition-none duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]']">
            <h1 class="text-3xl font-bold pr-5">😎 About Me</h1>
            <div class="flex-grow border-t border-black dark:border-white border-1"></div>
        </div>
        <div :class="['flex flex-col gap-y-4 xl:grid xl:grid-cols-2 xl:gap-x-5 xl:gap-y-0 mb-36 text-slate-500 dark:text-slate-300 transition-all motion-reduce:transition-none duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-300', visible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-3 opacity-0 scale-[0.98]']">
            <div class="order-2 xl:order-none">
                <p v-for="paragraph in content.autobiography">{{ paragraph }}<br/><br/></p>
                <div>
                    <p class="pb-3">Most Recent Tech Stack...</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-children">
                        <div
                            v-for="(tech, index) in content.techStack"
                            :key="tech"
                            :style="{ '--i': index }"
                            class="flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 px-4 py-3 shadow-sm hover:shadow-md hover:border-link-color hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        >
                            <img
                                :src="{
                                    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
                                    'Vue.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
                                    'PHP': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
                                    'Laravel': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
                                    'Filament PHP': 'https://filamentphp.com/favicon/apple-touch-icon.png',
                                    'Inertia.js': 'https://avatars.githubusercontent.com/u/47703742?s=200&v=4',
                                    'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
                                    'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
                                    'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
                                }[tech]"
                                :alt="tech"
                                class="h-5 w-5 object-contain"
                                loading="lazy"
                            />

                            <span class="font-medium text-slate-700 dark:text-slate-200">
                                {{ tech }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="grid grid-rows-2 gap-y-4 order-1 xl:order-none">
                <div class="grid grid-cols-2 gap-x-4">
                    <div>
                        <img :src="getImageUrl(content.photo1Link)" class="shadow-md" loading="lazy"/>
                    </div>
                    <div>
                        <img :src="getImageUrl(content.photo2Link)" class="shadow-md" loading="lazy"/>
                    </div>
                </div>
                <div>
                    <img :src="getImageUrl(content.photo3Link)" class="shadow-md" loading="lazy"/>
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
import { ref } from 'vue';
import { onIntersect } from '../composables/onIntersect'

const props = defineProps({
    content: Object,
    transitions: Object
})

const aboutSection = ref({})
const visible = props.transitions.active && window.matchMedia('(prefers-reduced-motion: no-preference)').matches ? onIntersect(aboutSection, !!props.transitions.showOnce, { threshold: props.transitions.thresholdOption }) : true

// Static Images
let getImageUrl = (path) => {
  return new URL(`../assets/${path}`, import.meta.url).href
}

</script>