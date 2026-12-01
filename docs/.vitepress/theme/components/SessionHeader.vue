<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()

const isSessionPage = computed(() => Boolean(frontmatter.value?.day && frontmatter.value?.track))

const tags = computed<string[]>(() =>
  Array.isArray(frontmatter.value?.tags) ? frontmatter.value.tags.map(String) : []
)

const rawSourceUrl = computed(() => {
  const source = frontmatter.value?.rawSource
  if (!source) return null
  return `https://github.com/smford/aws-reinvent-2026-notes/blob/main/${source}`
})
</script>

<template>
  <section v-if="isSessionPage" class="session-header" aria-label="Session metadata">
    <div class="session-meta-row">
      <span class="session-badge session-badge--day">
        {{ frontmatter.day }}<template v-if="frontmatter.date"> · {{ frontmatter.date }}</template>
      </span>
      <span class="session-badge session-badge--track">{{ frontmatter.track }}</span>
      <span v-if="frontmatter.level" class="session-badge session-badge--level">
        Level {{ frontmatter.level }}
      </span>
      <span v-if="frontmatter.sessionCode" class="session-badge session-badge--level">
        {{ frontmatter.sessionCode }}
      </span>
    </div>

    <p v-if="frontmatter.summary" class="session-summary">
      {{ frontmatter.summary }}
    </p>

    <div v-if="tags.length || rawSourceUrl" class="session-footer-row">
      <ul v-if="tags.length" class="session-tags" aria-label="Session topics">
        <li v-for="tag in tags" :key="tag" class="session-tag">#{{ tag }}</li>
      </ul>

      <a
        v-if="rawSourceUrl"
        :href="rawSourceUrl"
        class="raw-source-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        View raw notes ({{ frontmatter.rawSource }}) ↗
      </a>
    </div>
  </section>
</template>
