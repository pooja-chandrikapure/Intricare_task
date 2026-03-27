<template>
  <div>
    <v-row>

      <v-col
        cols="12"
        md="5"
      >
        <v-sheet
          border
          class="pa-4 h-100"
          rounded="lg"
        >
          <p class="text-body-2 font-weight-medium mb-3">
            Basic LinkedIn Search
          </p>
          <v-text-field
            v-model="linkedinUrl"
            density="compact"
            hide-details
            placeholder="https://www.linkedin.com/search/results/people/..."
            rounded="lg"
            variant="outlined"
          />
          <p class="text-caption text-medium-emphasis mt-2 mb-0">
            Filter profiles in the
            <a
              class="text-primary text-decoration-none"
              href="https://www.linkedin.com/search/results/people/"
              rel="noopener noreferrer"
              target="_blank"
            >LinkedIn search</a>
            and paste the URL above
          </p>
        </v-sheet>
      </v-col>

      <v-col
        cols="12"
        md="4"
      >
        <v-sheet
          border
          class="pa-4 h-100"
          rounded="lg"
        >
          <p class="text-body-2 font-weight-medium mb-3">
            Upload CSV File
          </p>
          <v-sheet
            border
            class="pa-4 text-center cursor-pointer"
            color="blue-lighten-5"
            rounded="lg"
            style="border-style: dashed !important; border-color: #3666EE !important;"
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
            >
            <v-icon
              color="primary"
              size="24"
            >
              mdi-upload
            </v-icon>
            <p class="text-caption text-primary font-weight-medium mt-1 mb-0">
              {{ selectedFile ? selectedFile.name : 'Drop file here' }}
            </p>
          </v-sheet>
        </v-sheet>
      </v-col>

      <v-col
        cols="12"
        md="3"
      >
        <v-sheet
          border
          class="pa-4 h-100"
          rounded="lg"
        >
          <p class="text-body-2 font-weight-medium mb-3">
            Advanced options
          </p>
          <v-checkbox
            v-model="useWebhook"
            color="primary"
            density="compact"
            hide-details
            label="Use Webhook"
          />
          <p class="text-caption text-medium-emphasis mt-2 mb-0">
            Use a webhook to send leads automatically.
          </p>
        </v-sheet>
      </v-col>
    </v-row>

    <div class="d-flex align-center justify-space-between mt-6">
      <v-btn
        color="primary"
        variant="text"
        @click="$emit('back')"
      >
        Back
      </v-btn>
      <div class="d-flex ga-2">
        <v-btn
          color="grey-darken-1"
          rounded="lg"
          variant="outlined"
          @click="$emit('save-draft')"
        >
          Save as Draft
        </v-btn>
        <v-btn
          class="btn-gradient"
          rounded="lg"
          variant="flat"
          @click="$emit('next')"
        >
          Continue
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  defineEmits(['back', 'next', 'save-draft'])

  const linkedinUrl = ref('')
  const useWebhook = ref(false)
  const fileInput = ref<HTMLInputElement>()
  const selectedFile = ref<File | null>(null)

  function triggerFileInput () {
    fileInput.value?.click()
  }

  function onFileChange (e: Event) {
    const target = e.target as HTMLInputElement
    if (target.files?.[0]) selectedFile.value = target.files[0]
  }

  function onDrop (e: DragEvent) {
    if (e.dataTransfer?.files?.[0]) selectedFile.value = e.dataTransfer.files[0]
  }
</script>
<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
