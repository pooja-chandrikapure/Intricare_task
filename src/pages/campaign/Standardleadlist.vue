<template>
  <div>
    <v-row>
      <v-col
        cols="12"
        md="6"
      >
        <p class="text-body-2 font-weight-medium mb-2">
          Campaign Name
        </p>
        <v-text-field
          v-model="campaignName"
          density="compact"
          hide-details="auto"
          placeholder="e.g. Founder Outreach – India"
          variant="outlined"
        />
        <p class="text-caption text-medium-emphasis mt-1 mb-0">
          Give your workflow a clear name so you can find it later.
        </p>
      </v-col>

      <v-col
        cols="12"
        md="6"
      >
        <p class="text-body-2 font-weight-medium mb-2">
          Campaign Type
        </p>
        <v-select
          v-model="campaignType"
          density="compact"
          hide-details="auto"
          :items="campaignTypes"
          variant="outlined"
        />
        <p class="text-caption text-medium-emphasis mt-1 mb-0">
          Choose how this workflow will start.
        </p>
      </v-col>

      <v-col
        cols="12"
        md="6"
      >
        <p class="text-body-2 font-weight-medium mb-2">
          Outreach Channel
        </p>
        <v-btn-toggle
          v-model="outreachChannel"
          color="primary"
          density="compact"
          divided
          rounded="lg"
          variant="outlined"
        >
          <v-btn value="email">
            Email Only
          </v-btn>
          <v-btn value="linkedin">
            LinkedIn Only
          </v-btn>
          <v-btn value="both">
            LinkedIn + Email
          </v-btn>
        </v-btn-toggle>
        <p class="text-caption text-medium-emphasis mt-2 mb-0">
          Select how you want to reach your leads in this workflow.
        </p>
      </v-col>

      <v-col
        cols="12"
        md="6"
      >
        <p class="text-body-2 font-weight-medium mb-2">
          Sending Schedule
        </p>
        <div class="d-flex align-center ga-2 flex-wrap">
          <v-sheet
            border
            class="px-4 d-flex align-center ga-2"
            height="40"
            rounded="lg"
          >
            <span class="text-caption text-medium-emphasis">Mon - Fri 9:00 AM - 5 : 00 PM</span>
            <v-btn
              color="grey"
              icon
              size="x-small"
              variant="text"
            >
              <v-icon size="14">
                mdi-close
              </v-icon>
            </v-btn>
          </v-sheet>
          <v-btn
            color="primary"
            rounded="lg"
            variant="outlined"
          >
            + Add new time
          </v-btn>
        </div>
        <p class="text-caption text-medium-emphasis mt-2 mb-0">
          Messages are sent only within your selected hours.
        </p>
      </v-col>
    </v-row>

    <div class="d-flex justify-end mt-8">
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
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  defineEmits(['next'])

  const campaignName = ref('')
  const campaignType = ref('LinkedIn Invitation')
  const outreachChannel = ref('linkedin')

  const campaignTypes = [
    'LinkedIn Invitation',
    'LinkedIn Message',
    'Email',
    'LinkedIn + Email',
  ]
</script>
<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
