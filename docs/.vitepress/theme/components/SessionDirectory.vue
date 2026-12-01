<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as sessions } from '../data/sessions.data'

const props = withDefaults(
  defineProps<{
    dayFilter?: string
    showFilters?: boolean
  }>(),
  {
    dayFilter: '',
    showFilters: true,
  }
)

const selectedDay = ref<string>(props.dayFilter || 'All')
const selectedTag = ref<string>('All')

const availableDays = computed(() => {
  const seen = new Set<string>()
  const days: string[] = []
  for (const s of sessions) {
    if (!seen.has(s.day)) {
      seen.add(s.day)
      days.push(s.day)
    }
  }
  return ['All', ...days]
})

const availableTags = computed(() => {
  const counts = new Map<string, number>()
  for (const s of sessions) {
    if (selectedDay.value !== 'All' && s.day !== selectedDay.value) continue
    for (const tag of s.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1)
    }
  }
  return [
    'All',
    ...Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag),
  ]
})

const filteredSessions = computed(() =>
  sessions.filter((s) => {
    const dayMatch = selectedDay.value === 'All' || s.day === selectedDay.value
    const tagMatch = selectedTag.value === 'All' || s.tags.includes(selectedTag.value)
    return dayMatch && tagMatch
  })
)

function selectDay(day: string) {
  selectedDay.value = day
  selectedTag.value = 'All'
}
</script>

<template>
  <div class="session-directory">
    <div v-if="showFilters && sessions.length > 0" class="directory-controls">
      <div v-if="!dayFilter" class="filter-group" role="group" aria-label="Filter by day">
        <span class="filter-label">Day</span>
        <button
          v-for="day in availableDays"
          :key="day"
          type="button"
          class="filter-pill"
          :aria-pressed="selectedDay === day"
          @click="selectDay(day)"
        >
          {{ day }}
        </button>
      </div>

      <div v-if="availableTags.length > 2" class="filter-group" role="group" aria-label="Filter by topic">
        <span class="filter-label">Topic</span>
        <button
          v-for="tag in availableTags"
          :key="tag"
          type="button"
          class="filter-pill"
          :aria-pressed="selectedTag === tag"
          @click="selectedTag = tag"
        >
          {{ tag }}
        </button>
      </div>
    </div>

    <div v-if="filteredSessions.length" class="session-grid">
      <article v-for="session in filteredSessions" :key="session.url" class="session-card">
        <header>
          <span class="card-day">
            {{ session.day }}<template v-if="session.date"> · {{ session.date }}</template>
          </span>
          <span class="card-track">{{ session.track }}</span>
        </header>

        <h3>
          <a :href="withBase(session.url)" class="card-link">{{ session.title }}</a>
        </h3>

        <p class="card-summary">{{ session.summary }}</p>

        <footer v-if="session.tags.length">
          <span v-for="tag in session.tags" :key="tag" class="card-tag">#{{ tag }}</span>
        </footer>
      </article>
    </div>

    <div v-else class="directory-empty">
      No sessions match the selected filters yet.
    </div>
  </div>
</template>
