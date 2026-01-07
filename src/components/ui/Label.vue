<script setup>
import { computed } from 'vue'

const cn = (...classes) => classes.filter(Boolean).join(' ')

const props = defineProps({
  className: {
    type: String,
    default: ''
  }
})

const labelClasses = computed(() => {
  return cn(
    'text-sm font-medium leading-none',
    props.className
  )
})
</script>