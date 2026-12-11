<script setup>
import { computed } from 'vue';
import PageLayout from '../components/PageLayout.vue';
import SectionHeader from '../components/SectionHeader.vue';

const props = defineProps({ page: { type: Object, required: true } });

const pad = (n) => String(n).padStart(2, '0');

// 依照資料決定要顯示哪些區塊，編號自動產生
const blocks = computed(() => {
    const list = ['problem', 'steps'];
    if (props.page.examples?.length) list.push('examples');
    list.push('code');
    if (props.page.complexity) list.push('complexity');
    return list;
});

const titles = { problem: '題目理解', steps: '解題思路', examples: '範例分析', code: 'C++ 實作', complexity: '複雜度分析' };
</script>

<template>
    <PageLayout :logo="page.logo" :back="page.back" variant="coding" :hero="page.hero" :tags="page.tags">
        <section v-for="(block, i) in blocks" :key="block">
            <SectionHeader :title="`${pad(i + 1)} / ${titles[block]}`" />

            <template v-if="block === 'problem'">
                <div class="problem-box">
                    <span class="problem-label">DESCRIPTION</span>
                    <h3>{{ page.description.heading }}</h3>
                    <p>{{ page.description.text }}</p>
                </div>
                <div class="io-grid">
                    <div class="io-box">
                        <span class="problem-label">INPUT</span>
                        <p>{{ page.input }}</p>
                    </div>
                    <div class="io-box">
                        <span class="problem-label">OUTPUT</span>
                        <p>{{ page.output }}</p>
                    </div>
                </div>
                <div v-if="page.constraints" class="problem-box">
                    <span class="problem-label">CONSTRAINTS</span>
                    <p>{{ page.constraints }}</p>
                </div>
            </template>

            <div v-else-if="block === 'steps'" class="solution-steps">
                <div v-for="(step, n) in page.steps" :key="n">
                    <span class="step-number">{{ pad(n + 1) }}</span>
                    <div><h3>{{ step.title }}</h3><p v-html="step.text"></p></div>
                </div>
            </div>

            <template v-else-if="block === 'examples'">
                <div v-for="example in page.examples" :key="example.label" class="problem-box">
                    <span class="problem-label">{{ example.label }}</span>
                    <p v-html="example.text"></p>
                </div>
            </template>

            <div v-else-if="block === 'code'" class="code-panel">
                <div class="code-panel-header"><span>SOLUTION / {{ page.code.file }}</span><span>{{ page.code.badge }}</span></div>
                <pre><code>{{ page.code.source }}</code></pre>
            </div>

            <div v-else-if="block === 'complexity'" class="problem-box">
                <p v-html="page.complexity"></p>
            </div>
        </section>
    </PageLayout>
</template>
