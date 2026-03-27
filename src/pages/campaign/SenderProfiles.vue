<template>
  <div>
    <v-btn-toggle
      v-model="activeTab"
      class="mb-4"
      density="compact"
      divided
      rounded="lg"
      style="border: 1px solid #3666EE;"
      variant="outlined"
    >
      <v-btn value="linkedin">
        LinkedIn Profile
      </v-btn>
      <v-btn value="email">
        Email Accounts
      </v-btn>
    </v-btn-toggle>

    <div v-if="activeTab === 'linkedin'">
      <v-sheet
        border
        rounded="lg"
      >
        <div class="d-flex align-center justify-space-between pa-4">
          <div>
            <div class="d-flex align-center ga-2 mb-1">
              <img
                height="18"
                src="/svg/linkedin-2.svg"
                style="display: flex;"
                width="18"
              >
              <p class="text-body-2 font-weight-bold mb-0">
                LinkedIn Profile
              </p>
            </div>
            <p class="text-caption text-medium-emphasis mb-0">
              Pick which LinkedIn profiles you want to use for this campaign.
            </p>
          </div>
          <v-btn
            color="#3666EE"
            prepend-icon="mdi-plus"
            rounded="lg"
            variant="flat"
          >
            Add Account
          </v-btn>
        </div>

        <v-divider />

        <div class="d-flex align-center justify-space-between pa-4">
          <div class="d-flex align-center ga-2">
            <span class="text-caption text-medium-emphasis">Show</span>
            <v-select
              v-model="perPage"
              density="compact"
              hide-details
              :items="[10, 25, 50]"
              style="min-width: 70px;"
              variant="outlined"
            />
          </div>
          <v-text-field
            v-model="search"
            density="compact"
            hide-details
            placeholder="Search"
            prepend-inner-icon="mdi-magnify"
            style="max-width: 220px;"
            variant="outlined"
          />
        </div>

        <v-divider />

        <div class="px-4 py-2 bg-grey-lighten-4">
          <v-row
            align="center"
            no-gutters
          >
            <v-col cols="auto">
              <v-checkbox
                v-model="selectAll"
                density="compact"
                hide-details
                @change="toggleSelectAll"
              />
            </v-col>
            <v-col>
              <span class="text-caption font-weight-bold text-grey-darken-1">NAME</span>
            </v-col>
            <v-col cols="2">
              <span class="text-caption font-weight-bold text-grey-darken-1">HEALTH</span>
            </v-col>
            <v-col cols="2">
              <span class="text-caption font-weight-bold text-grey-darken-1">DAILY LIMITS</span>
            </v-col>
            <v-col cols="2">
              <span class="text-caption font-weight-bold text-grey-darken-1">ACCOUNT TYPE</span>
            </v-col>
            <v-col cols="2">
              <span class="text-caption font-weight-bold text-grey-darken-1">STATUS</span>
            </v-col>
          </v-row>
        </div>

        <v-divider />

        <div
          v-for="profile in filteredProfiles"
          :key="profile.id"
        >
          <div class="px-4 py-3">
            <v-row
              align="center"
              no-gutters
            >

              <v-col cols="auto">
                <v-checkbox
                  v-model="selectedProfiles"
                  density="compact"
                  hide-details
                  :value="profile.id"
                />
              </v-col>

              <v-col>
                <div class="d-flex align-center ga-2">
                  <v-avatar size="36">
                    <v-img
                      :alt="profile.name"
                      :src="profile.svgSrc"
                    />
                  </v-avatar>
                  <div>
                    <p class="text-body-2 font-weight-medium mb-0">
                      {{ profile.name }}
                    </p>
                    <p class="text-caption text-medium-emphasis mb-0">
                      {{ profile.connections }} connections
                    </p>
                  </div>
                </div>
              </v-col>

              <v-col cols="2">
                <v-progress-circular
                  color="orange"
                  :model-value="profile.health"
                  size="40"
                  width="4"
                >
                  <span class="text-caption font-weight-bold">{{ profile.health }}</span>
                </v-progress-circular>
              </v-col>

              <v-col cols="2">
                <v-chip
                  color="white"
                  rounded="lg"
                  size="small"
                  style="border: 1px solid #D0D0D0;"
                  variant="flat"
                >
                  <span class="text-caption text-grey-darken-2">{{ profile.dailyLimit }}</span>
                </v-chip>
              </v-col>

              <v-col cols="2">
                <div class="d-flex align-center ga-2">
                  <v-icon
                    color="amber-darken-2"
                    size="18"
                  >
                    mdi-linkedin
                  </v-icon>
                  <span class="text-body-2">{{ profile.accountType }}</span>
                </div>
              </v-col>

              <v-col cols="2">
                <v-chip
                  :color="profile.status === 'Connected' ? 'success' : 'error'"
                  rounded="xl"
                  size="small"
                  variant="flat"
                >
                  {{ profile.status }}
                </v-chip>
              </v-col>
            </v-row>
          </div>
          <v-divider />
        </div>

      </v-sheet>
    </div>

    <div v-if="activeTab === 'email'">
      <v-sheet
        border
        class="pa-6 text-center"
        rounded="lg"
      >
        <v-icon
          class="mb-3"
          color="grey-lighten-1"
          size="48"
        >
          mdi-email-outline
        </v-icon>
        <p class="text-body-2 text-medium-emphasis">
          No email accounts added yet.
        </p>
        <v-btn
          class="mt-3"
          color="primary"
          prepend-icon="mdi-plus"
          rounded="lg"
          variant="flat"
        >
          Add Email Account
        </v-btn>
      </v-sheet>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'

  const activeTab = ref('linkedin')
  const search = ref('')
  const perPage = ref(10)
  const selectAll = ref(false)
  const selectedProfiles = ref<number[]>([])

  const profiles = ref([
    {
      id: 1,
      name: 'Edgar Jones',
      svgSrc: '/img/senderImg.png',
      connections: '1,250',
      health: 72,
      dailyLimit: 'Invites: 40 / day',
      accountType: 'Premium',
      status: 'Connected',
    },
  ])

  const filteredProfiles = computed(() =>
    profiles.value.filter(p =>
      p.name.toLowerCase().includes(search.value.toLowerCase()),
    ),
  )

  function toggleSelectAll () {
    selectedProfiles.value = selectAll.value ? profiles.value.map(p => p.id) : []
  }
</script>

<style scoped>
:deep(.v-btn--active) {
  background-color: #CFDAFE !important;
  color: #3666EE !important;
}
</style>
