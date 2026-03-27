<template>
  <v-sheet
    border
    class="pa-3 pa-md-4"
    rounded="lg"
  >
    <v-sheet
      border
      class="pa-6 pa-md-8 text-center cursor-pointer"
      color="blue-lighten-5"
      rounded="lg"
      style="border-style: dashed !important; border-color: rgb(var(--v-theme-primary)) !important;"
      @click="triggerFileInput"
      @dragover.prevent
      @drop.prevent="onDrop"
    >
      <input
        ref="fileInput"
        accept=".csv"
        class="d-none"
        type="file"
        @change="onFileChange"
      />
      <img
        alt="upload icon"
        height="30"
        src="/svg/Download.svg"
        width="30"
      >
      <v-icon
        class="mb-3"
        size="32"
      >
      </v-icon>
      <p class="text-body-2 text-blue-lighten-1 font-weight-medium mb-1">
        Drag a File or click a browse
      </p>
      <p class="text-caption text-medium-emphasis mb-0">
        File with up to 100 rows works best
      </p>
      <p
        v-if="selectedFile"
        class="text-caption text-success mt-2 mb-0"
      >
        {{ selectedFile.name }}
      </p>
    </v-sheet>
    <div class="d-flex align-center ga-1 mt-3">
      <img
        height="20"
        src="/svg/cloud-download.svg"
        width="18"
      >
      <v-icon
        class="mb-0"
        size="16"
      >
      </v-icon>
      <a
        class="text-caption text-black text-decoration-none "
        href="#"
      >
        Download a sample file
      </a>
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const fileInput = ref<HTMLInputElement>()
  const selectedFile = ref<File | null>(null)

  function triggerFileInput () {
    fileInput.value?.click()
  }

  function onFileChange (e: Event) {
    const target = e.target as HTMLInputElement
    if (target.files?.[0]) {
      selectedFile.value = target.files[0]
    }
  }

  function onDrop (e: DragEvent) {
    if (e.dataTransfer?.files?.[0]) {
      selectedFile.value = e.dataTransfer.files[0]
    }
  }
</script>
