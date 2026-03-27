<template>
  <MainLayout :breadcrumbs="[{ label: 'Campaign', to: '/campaign' }]">

    <v-row
      class="mb-4"
      no-gutters
    >
      <v-col
        class="pr-2"
        cols="auto"
      >
        <v-select
          v-model="filter"
          density="compact"
          hide-details
          :items="filterOptions"
          style="min-width: 120px;"
          variant="outlined"
        />
      </v-col>
      <v-col cols="auto">
        <v-text-field
          v-model="search"
          density="compact"
          hide-details
          placeholder="Search"
          prepend-inner-icon="mdi-magnify"
          style="min-width: 220px;"
          variant="outlined"
        />
      </v-col>
    </v-row>

    <v-row
      align="center"
      justify="center"
      style="min-height: 60vh;"
    >
      <v-col
        class="text-center"
        cols="12"
      >

        <div class="d-flex justify-center mb-6">
          <v-img
            height="200"
            src="/svg/OBJECT.svg"
            width="200"
          />
        </div>

        <v-btn
          class="btn-gradient"
          rounded="lg"
          size="large"
          variant="flat"
          @click="openNewCampaign"
        >
          New Campaign
        </v-btn>
      </v-col>
    </v-row>

  </MainLayout>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import MainLayout from '@/components/layout/MainLayout.vue'

  const router = useRouter()

  const filter = ref('All')
  const search = ref('')
  const filterOptions = ['All', 'Active', 'Paused', 'Completed', 'Draft']

  function openNewCampaign () {
    router.push('/campaign/advance')
  }
</script>

<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
