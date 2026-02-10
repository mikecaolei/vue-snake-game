<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        @click.self="handleClose"
      >
        <div class="glass-card p-6 max-w-md w-full bounce-in">
          <div v-if="title" class="text-2xl font-bold mb-4">
            {{ title }}
          </div>
          <div class="mb-6">
            <slot />
          </div>
          <div class="flex gap-3 justify-end">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  show: boolean;
  title?: string;
  closeOnClickOutside?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  closeOnClickOutside: true,
});

const emit = defineEmits<{
  close: [];
}>();

const handleClose = () => {
  if (props.closeOnClickOutside) {
    emit('close');
  }
};
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
