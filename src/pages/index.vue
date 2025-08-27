<script setup lang="ts">
import { Toast, Tooltip } from 'reka-ui/namespaced'
</script>

<template>
  <Toast.Provider>
    <Tooltip.Provider>
      <div class="relative flex size-full flex-col">
        <div
          class="
            relative flex size-full flex-row-reverse overflow-hidden
            print:overflow-auto
          "
        >
          <div
            class="
              size-full overflow-hidden
              print:overflow-auto
            "
          >
            <RouterView />
          </div>
        </div>
      </div>
    </Tooltip.Provider>

    <Toast.Viewport class="fixed top-4 right-4" />
  </Toast.Provider>
</template>
