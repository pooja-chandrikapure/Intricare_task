<template>
  <v-sheet
    border
    class="px-3 px-sm-4 d-flex align-center flex-wrap"
    elevation="0"
    min-height="56"
    rounded="lg"
  >
    <!-- Mobile Menu -->
    <v-app-bar-nav-icon
      v-if="!mdAndUp"
      density="compact"
      @click="$emit('toggle-drawer')"
    />

    <!-- Breadcrumb -->
    <v-breadcrumbs
      class="pa-0 flex-grow-1 overflow-hidden"
      density="compact"
      :items="breadcrumbItems"
    >
      <template #prepend>
        <v-icon class="mr-1" color="primary" size="16">
          mdi-home-outlines
        </v-icon>
      </template>

      <template #divider>
        <v-icon color="grey-lighten-1" size="14">
          mdi-chevron-right
        </v-icon>
      </template>

      <template #title="{ item }">
        <span
          class="text-truncate d-inline-block"
          :class="item.disabled
            ? 'text-grey-darken-3 font-weight-semibold text-body-2'
            : 'text-blue text-body-2'"
          style="max-width: 120px;"
        >
          {{ item.title }}
        </span>
      </template>
    </v-breadcrumbs>

    <!-- Right Section -->
    <div class="d-flex align-center ga-2 mt-1 mt-sm-0">
      <div class="d-flex flex-column align-end text-right">
        <span class="text-body-2 font-weight-bold text-grey-darken-3">
          John Doe
        </span>
        <span class="text-caption text-grey">
          Admin
        </span>
      </div>

      <v-avatar border="sm" size="32">
        <v-img alt="John Doe" src="/img/Active.png" />
      </v-avatar>
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useDisplay } from 'vuetify'

  interface Breadcrumb {
    label: string
    to?: string
  }

  const props = defineProps<{
    breadcrumbs: Breadcrumb[]
  }>()

  defineEmits(['toggle-drawer'])

  const { mdAndUp } = useDisplay()

  const breadcrumbItems = computed(() =>
    props.breadcrumbs.map((crumb, i) => ({
      title: crumb.label,
      to: crumb.to,
      disabled: i === props.breadcrumbs.length - 1,
    })),
  )
</script>
