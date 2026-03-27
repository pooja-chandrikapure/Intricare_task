<template>
  <MainLayout
    :breadcrumbs="[
      { label: 'Campaign', to: '/campaign' },
      { label: 'Standard Campaign' },
    ]"
  >

    <v-sheet
      border
      class="d-flex align-center pa-1 mb-6 overflow-x-auto"
      rounded="lg"
    >
      <v-btn
        v-for="(step, i) in steps"
        :key="step.key"
        class="mr-1"
        :color="currentStep === i ? 'white' : 'grey'"
        rounded="lg"
        :size="smAndUp ? 'default' : 'small'"
        :variant="currentStep === i ? 'flat' : 'text'"
        @click="currentStep = i"
      >
        <template #prepend>
          <v-img
            :height="smAndUp ? 28 : 22"
            :src="currentStep === i ? step.activeIcon : step.inactiveIcon"
            :width="smAndUp ? 28 : 22"
          />
        </template>
        {{ step.label }}
        <v-icon
          v-if="i < steps.length - 1"
          class="ml-1"
          size="16"
        >
          mdi-chevron-right
        </v-icon>
      </v-btn>
    </v-sheet>

    <Standardleadlist v-if="currentStep === 0" />
    <StandardtargetAudience v-else-if="currentStep === 1" />
    <StandardCampaign
      v-else-if="currentStep === 2"
      @continue="finish"
    />
  </MainLayout>
</template>
<script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import MainLayout from '@/components/layout/MainLayout.vue'
  import StandardCampaign from './StandardCampaign.vue'
  import Standardleadlist from './Standardleadlist.vue'
  import StandardtargetAudience from './StandardtargetAudience.vue'

  const router = useRouter()
  const { smAndUp } = useDisplay()

  const currentStep = ref(0)
  const steps = [
    { key: 'leads', label: 'Leads List', activeIcon: '/img/Target Button.png', inactiveIcon: '/svg/lead-gray.svg' },
    { key: 'audience', label: 'Target Audience', activeIcon: '/svg/targetbtn.svg', inactiveIcon: '/svg/target-gray.svg' },
    { key: 'campaign', label: 'Campaign', activeIcon: '/svg/campaign.svg', inactiveIcon: '/svg/campaign-gray.svg' },
  ]

  function finish () {
    router.push('/campaign')
  }
</script>
