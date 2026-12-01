<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{
  code: string
}>()

const { isDark } = useData()
const svg = ref('')
const error = ref('')

let renderCounter = 0

async function renderDiagram() {
  if (typeof window === 'undefined') return

  try {
    const decoded = decodeURIComponent(props.code)
    const { default: mermaid } = await import('mermaid')

    mermaid.initialize({
      startOnLoad: false,
      theme: isDark.value ? 'dark' : 'neutral',
      securityLevel: 'loose',
    })

    const id = `mermaid-${Math.random().toString(36).slice(2, 9)}-${++renderCounter}`
    const result = await mermaid.render(id, decoded)
    svg.value = result.svg
    error.value = ''
  } catch (err) {
    error.value = err instanceof Error ? err.message : String(err)
  }
}

onMounted(() => {
  renderDiagram()
})

watch([isDark, () => props.code], () => {
  renderDiagram()
})
</script>

<template>
  <div class="mermaid">
    <div v-if="error" class="mermaid-error">
      <strong>Diagram render error:</strong> {{ error }}
    </div>
    <div v-else-if="svg" class="mermaid-svg" v-html="svg" />
    <div v-else class="mermaid-loading">Rendering diagram…</div>
  </div>
</template>

<style scoped>
.mermaid-svg {
  inline-size: 100%;
  display: flex;
  justify-content: center;
}

.mermaid-svg :deep(svg) {
  max-inline-size: 100%;
  block-size: auto;
}

.mermaid-loading {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  padding-block: 1rem;
}

.mermaid-error {
  font-size: 0.85rem;
  color: var(--vp-c-danger-1);
}
</style>
