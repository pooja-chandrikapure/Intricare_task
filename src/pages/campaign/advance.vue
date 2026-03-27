<template>
  <MainLayout
    :breadcrumbs="[
      { label: 'Campaign', to: '/campaign' },
      { label: 'Advance Campaign' },
    ]"
  >

    <v-dialog
      v-model="showWorkflowModal"
      :max-width="smAndUp ? '700' : '100%'"
      persistent
    >
      <v-card rounded="xl">
        <div class="d-flex align-start justify-space-between px-4 px-md-6 pt-5 pt-md-6 pb-1">
          <div>
            <p class="text-subtitle-1 text-md-h6 font-weight-bold mb-1">
              Select Workflow Mode
            </p>
            <p class="text-caption text-md-body-2 text-grey mb-0">
              Choose how you want your campaign to behave
            </p>
          </div>
          <v-btn
            icon
            size="small"
            variant="text"
            @click="closeModal"
          >
            <v-icon
              color="grey"
              size="20"
            >
              mdi-close-circle-outline
            </v-icon>
          </v-btn>
        </div>

        <v-card-text class="px-4 px-md-6 py-4">
          <v-sheet
            border
            class="pa-3 pa-md-4 mb-3 cursor-pointer"
            :color="workflowMode === 'advanced' ? 'blue-lighten-5' : 'surface'"
            rounded="lg"
            @click="workflowMode = 'advanced'"
          >
            <div class="d-flex align-center justify-space-between">
              <div class="d-flex align-start ga-2 ga-md-3">
                <v-radio
                  v-model="workflowMode"
                  color="primary"
                  hide-details
                  value="advanced"
                />
                <div>
                  <div class="d-flex align-center ga-2 mb-1 flex-wrap">
                    <span class="text-body-2 font-weight-bold">Advanced Workflow</span>
                    <v-chip
                      color="success"
                      size="x-small"
                      variant="tonal"
                    >
                      Recommended
                    </v-chip>
                  </div>
                  <p class="text-caption text-medium-emphasis mb-2">
                    Best for high-volume outreach
                  </p>
                  <div class="d-flex ga-2 ga-md-3 flex-wrap">
                    <span
                      v-for="tag in ['Conditional logic', 'Multiple paths', 'More control']"
                      :key="tag"
                      class="text-caption text-medium-emphasis"
                    >
                      • {{ tag }}
                    </span>
                  </div>
                </div>
              </div>
              <v-img
                class="d-none d-sm-block"
                height="80"
                src="/img/advance.png"
                width="80"
              />
            </div>
          </v-sheet>

          <v-sheet
            border
            class="pa-3 pa-md-4 cursor-pointer"
            :color="workflowMode === 'standard' ? 'blue-lighten-5' : 'surface'"
            rounded="lg"
            @click="workflowMode = 'standard'"
          >
            <div class="d-flex align-center justify-space-between">
              <div class="d-flex align-start ga-2 ga-md-3">
                <v-radio
                  v-model="workflowMode"
                  color="primary"
                  hide-details
                  value="standard"
                />
                <div>
                  <p class="text-body-2 font-weight-bold mb-1">
                    Standard Workflow
                  </p>
                  <p class="text-caption text-medium-emphasis mb-2">
                    Best for beginners
                  </p>
                  <div class="d-flex ga-2 ga-md-3 flex-wrap">
                    <span
                      v-for="tag in ['Linear steps', 'No conditions', 'Easy Setup']"
                      :key="tag"
                      class="text-caption text-medium-emphasis"
                    >
                      • {{ tag }}
                    </span>
                  </div>
                </div>
              </div>
              <v-img
                class="d-none d-sm-block"
                height="80"
                src="/img/standard.png"
                width="80"
              />
            </div>
          </v-sheet>
        </v-card-text>

        <v-card-actions class="px-4 px-md-6 pb-5 pb-md-6 pt-0">
          <v-btn
            color="grey-darken-1"
            rounded="lg"
            :size="smAndUp ? 'large' : 'default'"
            variant="outlined"
            @click="closeModal"
          >
            Close
          </v-btn>
          <v-spacer />
          <v-btn
            class="btn-gradient"
            rounded="lg"
            :size="smAndUp ? 'large' : 'default'"
            variant="flat"
            @click="proceedFromModal"
          >
            Next
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-sheet
      border
      class="d-flex align-center pa-1 mb-4 overflow-x-auto"
      rounded="lg"
    >
    <v-btn
        class="mr-1"
        :color="currentStep === 1 ? 'white' : 'grey'"
        rounded="lg"
        :size="smAndUp ? 'default' : 'small'"
        :variant="currentStep === 1 ? 'flat' : 'text'"
        @click="currentStep = 1"
      >
        <template #prepend>
          <v-img
            height="35"
            :src="currentStep === 1
              ? '/img/Target Button.png'
              : '/svg/lead-gray.svg'"
            width="35"
          />
        </template>
        Define Target Audience
        <v-icon
          class="ml-1"
          size="16"
        >
          mdi-chevron-right
        </v-icon>
      </v-btn>

      <v-btn
        :color="currentStep === 2 ? 'white' : 'grey'"
        rounded="lg"
        :size="smAndUp ? 'default' : 'small'"
        :variant="currentStep === 2 ? 'flat' : 'text'"
        @click="currentStep = 2"
      >
        <template #prepend>
          <v-img
            height="35"
            :src="currentStep === 2
              ? '/svg/sender.svg'
              : '/svg/sender-gray.svg'"
            width="35"
          />
        </template>
        Sender Profiles
      </v-btn>
    </v-sheet>

    <div v-if="currentStep === 1">

      <div class="d-flex ga-4 mb-2">

        <div
          class="d-flex flex-column align-center"
          style="width: 24px; flex-shrink: 0;"
        >
          <v-avatar
            color="success"
            size="22"
          >
            <v-icon
              color="white"
              size="12"
            >
              mdi-check
            </v-icon>
          </v-avatar>
          <v-divider
            class="mt-1"
            thickness="2"
            vertical
          />
        </div>

        <div class="flex-grow-1 pb-4">

          <v-sheet
            border
            class="px-4 cursor-pointer"
            height="52"
            rounded="lg"
            @click="showImportMethod = !showImportMethod"
          >
            <div class="d-flex align-center justify-space-between h-100">
              <span class="text-body-2 font-weight-medium">Choose Import Method</span>
              <v-icon
                color="grey"
                size="20"
              >
                {{ showImportMethod ? 'mdi-chevron-up' : 'mdi-chevron-down' }}
              </v-icon>
            </div>
          </v-sheet>

          <v-expand-transition>
            <div v-if="showImportMethod">
              <v-row class="mt-2">
                <v-col
                  v-for="method in importMethods"
                  :key="method.key"
                  cols="6"
                  md="3"
                >
                  <v-sheet
                    border
                    class="pa-3 cursor-pointer h-100 position-relative"
                    :color="selectedMethod === method.key ? 'blue-lighten-5' : 'surface'"
                    rounded="lg"
                    @click="onMethodCardClick(method.key)"
                  >
                    <v-icon
                      v-if="selectedMethod === method.key"
                      class="position-absolute"
                      color="primary"
                      size="18"
                      style="top: 8px; right: 8px;"
                    >
                      mdi-check-circle
                    </v-icon>
                    <v-img
                      v-if="method.svgSrc"
                      class="mb-2"
                      height="22"
                      :src="method.svgSrc"
                      width="22"
                    />
                    <v-icon
                      v-else
                      class="mb-2"
                      color="primary"
                      size="22"
                    >
                      {{ method.icon }}
                    </v-icon>
                    <p class="text-body-2 font-weight-medium mb-1">
                      {{ method.title }}
                    </p>
                    <p class="text-caption text-medium-emphasis mb-0">
                      {{ method.description }}
                    </p>
                  </v-sheet>
                </v-col>
              </v-row>
            </div>
          </v-expand-transition>
        </div>
      </div>

      <div class="d-flex ga-4">

        <div
          class="d-flex flex-column align-center"
          style="width: 24px; flex-shrink: 0;"
        >
          <v-avatar
            color="white"
            size="22"
            style="border: 2px solid rgb(var(--v-theme-primary));"
          >
            <div
              class="bg-primary rounded-circle"
              style="width: 8px; height: 8px;"
            />
          </v-avatar>
        </div>

        <div class="flex-grow-1 pb-4">

          <v-sheet
            v-if="selectedMethod !== 'lookalike'"
            border
            class="px-4 cursor-pointer"
            height="52"
            rounded="lg"
            @click="showMethodPanel = !showMethodPanel"
          >
            <div class="d-flex align-center justify-space-between h-100">
              <span class="text-body-2 font-weight-medium">{{ activeMethod.panelTitle }}</span>
              <v-icon
                color="grey"
                size="20"
              >
                {{ showMethodPanel ? 'mdi-chevron-up' : 'mdi-chevron-down' }}
              </v-icon>
            </div>
          </v-sheet>

          <v-expand-transition>
            <div
              v-if="showMethodPanel"
              class="mt-2"
            >
              <LinkedInSearchPanel v-if="selectedMethod === 'linkedin'" />
              <UploadCsvPanel v-else-if="selectedMethod === 'csv'" />
              <LookalikeAudiencePanel v-else-if="selectedMethod === 'lookalike'" :open="lookalikePanelOpen" @close="lookalikePanelOpen = false" />
              <InboundWebhookPanel v-else-if="selectedMethod === 'webhook'" :open="InboundWebhookPanelOpen" @close="InboundWebhookPanelOpen = false" />
            </div>
          </v-expand-transition>
        </div>
      </div>

    </div>

    <div v-if="currentStep === 2">
      <SenderProfiles />
    </div>

    <div class="d-flex justify-end mt-6">
      <v-btn
        class="btn-gradient"
        rounded="lg"
        :size="smAndUp ? 'large' : 'default'"
        variant="flat"
        @click="nextStep"
      >
        Next
      </v-btn>
    </div>

  </MainLayout>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import MainLayout from '@/components/layout/MainLayout.vue'
  import InboundWebhookPanel from './InboundWebhookPanel.vue'
  import LinkedInSearchPanel from './LinkedInSearchPanel.vue'
  import LookalikeAudiencePanel from './LookalikeAudiencePanel.vue'
  import SenderProfiles from './SenderProfiles.vue'
  import UploadCsvPanel from './UploadCsvPanel.vue'

  const router = useRouter()
  const { smAndUp } = useDisplay()

  const showWorkflowModal = ref(true)
  const workflowMode = ref('advanced')
  const currentStep = ref(1)
  const selectedMethod = ref('linkedin')

  const showImportMethod = ref(true)
  const showMethodPanel = ref(true)

  const importMethods = [
    {
      key: 'linkedin',
      title: 'LinkedIn Search',
      icon: null,
      svgSrc: '/img/linkedin-01.png',
      description: '(Basic, Sales Nav, Post, Group or Event URL)',
      panelTitle: 'Paste LinkedIn Search URL',
    },
    {
      key: 'csv',
      title: 'Upload CSV File',
      icon: null,
      svgSrc: '/img/calendar.png',
      description: 'Upload LinkedIn profiles via CSV. Download Sample',
      panelTitle: 'Upload CSV File',
    },
    {
      key: 'lookalike',
      title: 'Lookalike Audience',
      icon: null,
      svgSrc: '/img/user-list.png',
      description: 'Upload your best profiles, let AI find their lookalikes.',
      panelTitle: 'Lookalike Audience',
    },
    {
      key: 'webhook',
      title: 'Inbound Webhook',
      icon: null,
      svgSrc: '/img/webboook.png',
      description: 'Sync leads from zapier, n8n make in real time',
      panelTitle: 'Inbound Webhook',
    },
  ]

  const activeMethod = computed (
    () => importMethods.find(m => m.key === selectedMethod.value) ?? importMethods[0],
  )

  function closeModal () {
    showWorkflowModal.value = false
    router.push('/campaign')
  }

  function proceedFromModal () {
    showWorkflowModal.value = false
    if (workflowMode.value === 'standard') {
      router.push('/campaign/standard')
    }
  }

  function nextStep () {
    if (currentStep.value < 2) {
      currentStep.value++
    }
  }
  const lookalikePanelOpen = ref(false)
  const InboundWebhookPanelOpen = ref(false)

  function onMethodCardClick (key: string) {
    selectedMethod.value = key
    if (key === 'lookalike') {
      lookalikePanelOpen.value = true
    }
    if (key === 'inbound-webhook') {
      InboundWebhookPanelOpen.value = true
    }
  }
</script>
<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
