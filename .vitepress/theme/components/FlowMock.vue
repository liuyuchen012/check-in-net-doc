<script setup lang="ts">
import { computed } from 'vue'
import type { Example } from '../demo-examples'

const props = defineProps<{ example: Example; shown: number }>()

const total = computed(() => props.example.steps.length)
const visible = computed(() => props.example.steps.slice(0, props.shown))
const done = computed(() => props.shown >= total.value)
const cited = computed(() => props.example.steps.filter((s) => s.source).length)
const status = computed(() =>
  done.value
    ? `处理完成 · ${total.value} 步 · 引用 ${cited.value} 个来源`
    : `正在处理 · 已完成 ${props.shown} / ${total.value} 步`,
)
</script>

<template>
  <div class="fx">
    <div class="fx-bar">
      <i /><i /><i />
      <span class="fx-path">agorain / {{ example.title }}</span>
    </div>
    <div class="fx-body">
      <aside class="fx-side">
        <p class="fx-side-h">工作区</p>
        <span
          v-for="(w, i) in example.workspace"
          :key="w"
          class="fx-side-item"
          :class="{ on: i === example.active }"
          >{{ w }}</span
        >
        <p class="fx-side-h">来源</p>
        <span v-for="s in example.sources" :key="s" class="fx-side-item">{{ s }}</span>
      </aside>

      <div class="fx-main">
        <p class="fx-q"><b>教师</b>{{ example.question }}</p>
        <ol class="fx-steps">
          <li v-for="(s, i) in visible" :key="s.tag" class="fx-step">
            <span class="fx-n">0{{ i + 1 }}</span>
            <div>
              <p class="fx-text"><span class="fx-tag">{{ s.tag }}</span><strong>{{ s.lead }}</strong>{{ s.text }}</p>
              <p v-if="s.source" class="fx-src">来源：{{ s.source }}</p>
            </div>
          </li>
        </ol>
        <p class="fx-status" :class="{ done }" aria-live="polite"><i />{{ status }}</p>
      </div>
    </div>
  </div>
</template>
