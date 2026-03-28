<template>
  <v-navigation-drawer
    v-model="drawer"
    border="end"
    class="sidebar"
    :permanent="mdAndUp"
    :temporary="!mdAndUp"
    width="240"
  >
    <v-list-item
      border="b"
      class="px-3 py-3"
    >
      <template #prepend>
        <v-img
          height="24"
          src="/svg/Isolation_Mode.svg"
          width="24"
        />
      </template>
      <v-list-item-title class="text-subtitle-2 font-weight-medium">
        Frontend Task
      </v-list-item-title>
      <template #append>
        <v-btn
          color="grey"
          icon
          size="10"
          variant="text"
          @click="drawer = false"
        >
          <v-img
            height="20"
            src="/svg/panel-right-close.svg"
            width="20"
          />
        </v-btn>
      </template>
    </v-list-item>

    <v-list
      class="px-2 py-2"
      density="compact"
      nav
    >
      <v-list-item
        v-for="item in navItems"
        :key="item.label"
        active-class="nav-active"
        :class="['mb-1 text-body-2', route.path.startsWith(item.baseRoute) ? 'nav-active' : '']"
        rounded="lg"
        :title="item.label"
        :to="item.to"
        @click="!mdAndUp && (drawer = false)"
      >
        <template #prepend>
          <span class="nav-icon-wrap mr-2">
            <img
              v-if="item.svgSrc"
              class="nav-svg-icon"
              height="18"
              :src="item.svgSrc"
              width="18"
            >
          </span>
        </template>
      </v-list-item>
    </v-list>

    <template #append>
      <v-divider />

      <div class="mx-2 mt-2 mb-2 pa-3 bg-grey-lighten-4 rounded-lg">

        <v-list-item class="px-0 mb-2" density="default">
          <template #prepend>
            <v-avatar class="mr-3" color="deep-purple-lighten-4" size="48">
              <v-img alt="John Doe" src="/img/Active.png" />
            </v-avatar>
          </template>
          <v-list-item-title class="text-body-1 font-weight-bold">
            John Doe
          </v-list-item-title>
          <v-list-item-subtitle class="text-body-2 text-grey">
            Admin
          </v-list-item-subtitle>
          <template #append>
            <v-btn
              border
              icon
              rounded="lg"
              size="small"
              variant="outlined"
            >
              <v-img height="20" src="/svg/logout.svg" width="20" />
            </v-btn>
          </template>
        </v-list-item>

        <div class="pl-1">
          <p class="text-caption text-grey mb-1" style="font-size: 11px;">
            Email
          </p>
          <p class="text-body-2 text-grey-darken-3 font-weight-medium mb-0">
            johndoe@gmail.com
          </p>
        </div>
      </div>

      <div class="mx-2 mb-3">
        <v-btn-toggle
          v-model="theme"
          class="w-100"
          color="primary"
          density="default"
          divided
          rounded="xl"
          variant="outlined"
        >
          <v-btn class="flex-1-1" size="default" value="light">
            <v-icon size="16" start>mdi-weather-sunny</v-icon>
            Light
          </v-btn>
          <v-btn class="flex-1-1" size="default" value="dark">
            <v-icon size="16" start>mdi-weather-night</v-icon>
            Dark
          </v-btn>
        </v-btn-toggle>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useDisplay } from 'vuetify'

  const { mdAndUp } = useDisplay()
  // const vuetifyTheme = useTheme()
  const route = useRoute()

  const drawer = ref(true)
  const theme = ref<'light' | 'dark'>('light')

  // function onThemeChange (val: 'light' | 'dark') {
  //   if (val) vuetifyTheme.change(val)
  // }
  const navItems = [
    { label: 'Campaign', to: '/campaign', baseRoute: '/campaign', icon: null, svgSrc: '/svg/marketing.svg' },
  ]

  defineExpose({ drawer })
</script>

<style scoped>
.sidebar :deep(.v-navigation-drawer__content) {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sidebar :deep(.v-list) {
  flex: 1;
}
.sidebar :deep(.nav-active) {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
.sidebar :deep(.nav-active .v-icon) {
  color: white !important;
  opacity: 1 !important;
}
.sidebar :deep(.nav-active .v-list-item-title) {
  color: white !important;
}
.nav-icon-wrap {
  display: flex;
  align-items: center;
}
/* Tint SVG img to white when active using CSS filter */
.sidebar :deep(.nav-active) .nav-svg-icon {
  filter: brightness(0) invert(1);
}
</style>
