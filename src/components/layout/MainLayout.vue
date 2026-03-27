<template>
  <v-layout class="bg-grey-lighten-4">

    <AppSidebar ref="sidebarRef" />

    <v-main class="bg-grey-lighten-4">
      <div
        class="pa-3 d-flex flex-column ga-3"
        style="min-height: 100vh;"
      >

        <AppHeader
          :breadcrumbs="breadcrumbs"
          @toggle-drawer="sidebarRef.drawer = !sidebarRef.drawer"
        />

        <v-sheet
          border
          class="pa-4 pa-md-5 flex-grow-1"
          elevation="0"
          rounded="lg"
        >
          <slot />
        </v-sheet>
      </div>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import AppHeader from '@/components/layout/AppHeader.vue'
  import AppSidebar from '@/components/layout/AppSidebar.vue'

  interface Breadcrumb {
    label: string
    to?: string
  }

  defineProps<{
    breadcrumbs: Breadcrumb[]
  }>()

  const sidebarRef = ref()
</script>
