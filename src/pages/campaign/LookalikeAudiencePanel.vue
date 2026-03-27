<template>
  <div>
    <v-dialog
      v-model="showEmptyModal"
      max-width="600"
    >
      <v-card rounded="lg">
        <div class="d-flex align-start justify-space-between px-6 pt-6 pb-2 bg-grey-lighten-4">
          <div>
            <p class="text-subtitle-1 font-weight-bold mb-1 ">
              Lookalikes
            </p>
            <p class="text-caption text-medium-emphasis mb-0">
              Select a lookalike list for this campaign
            </p>
          </div>
          <v-btn
            icon
            size="small"
            variant="text"
            @click="closeAll"
          >
            <v-icon
              color="grey"
              size="20"
            >
              mdi-close-circle-outline
            </v-icon>
          </v-btn>
        </div>

        <v-card-text class="px-6 py-4">
          <div class="d-flex flex-column align-center justify-center py-10">
            <p class="text-subtitle-1 font-weight-bold text-grey-darken-2 mb-1">
              You don't have any leads
            </p>
            <p class="text-caption text-medium-emphasis mb-5">
              Create a lead list to start running campaigns
            </p>
            <v-btn
              class="btn-gradient"
              rounded="md"
              variant="flat"
              @click="openListModal"
            >
              Create a List
            </v-btn>
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="showListModal"
      max-width="500"
    >
      <v-card rounded="xl">
        <div class="d-flex align-start justify-space-between px-6 pt-6 pb-4">
          <div>
            <p class="text-subtitle-1 font-weight-bold mb-1">
              Lookalikes
            </p>
            <p class="text-caption text-medium-emphasis mb-0">
              Select a lookalike list for this campaign
            </p>
          </div>
          <v-btn
            icon
            size="small"
            variant="text"
            @click="showListModal = false"
          >
            <v-icon
              color="grey"
              size="20"
            >
              mdi-close-circle-outline
            </v-icon>
          </v-btn>
        </div>

        <v-card-text class="px-6 pt-0 pb-2">
          <v-sheet
            v-for="list in leadLists"
            :key="list.id"
            border
            class="px-4 py-3 mb-2 cursor-pointer"
            :color="selectedListId === list.id ? 'blue-lighten-5' : 'blue-lighten-5'"
            rounded="lg"
            @click="selectedListId = selectedListId === list.id ? null : list.id"
          >
            <div class="d-flex align-center justify-space-between">
              <div class="d-flex align-center ga-3">
                <v-icon
                  color="blue-darken-1"
                  size="18"
                >
                  mdi-format-list-bulleted
                </v-icon>
                <span class="text-body-2 font-weight-medium">{{ list.name }}</span>
                <span class="text-caption text-medium-emphasis">({{ list.count }})</span>
              </div>
              <v-icon
                v-if="selectedListId === list.id"
                color="primary"
                size="20"
              >
                mdi-checkbox-marked
              </v-icon>
            </div>
          </v-sheet>

          <div class="d-flex justify-end mt-1">
            <v-btn
              color="primary"
              size="small"
              variant="text"
            >
              Add New
            </v-btn>
          </div>
        </v-card-text>

        <v-card-actions class="px-6 pb-6 pt-2">
          <v-spacer />
          <v-btn
            color="grey-darken-1"
            rounded="lg"
            variant="outlined"
            @click="showListModal = false"
          >
            Cancel
          </v-btn>
          <v-btn
            class="btn-gradient"
            :disabled="!selectedListId"
            rounded="lg"
            variant="flat"
            @click="confirmSelection"
          >
            Select List
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-sheet
      v-if="selectedList"
      border
      class="pa-4"
      rounded="lg"
    >
      <p class="text-body-2 font-weight-medium mb-1">
        Lookalike Audience
      </p>
      <p class="text-caption text-medium-emphasis mb-0">
        {{ selectedList.name }}
      </p>
    </v-sheet>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue'

  const props = defineProps<{
    open: boolean
  }>()

  const emit = defineEmits(['close'])

  const showEmptyModal = ref(false)
  const showListModal = ref(false)
  const selectedListId = ref<number | null>(null)

  const leadLists = ref([
    { id: 1, name: 'Founder', count: '1000+ Users in the List' },
    { id: 2, name: 'Tech Profiles', count: '1000+ Users in the List' },
  ])

  const selectedList = computed (
    () => leadLists.value.find(l => l.id === selectedListId.value) ?? null,
  )

  watch(() => props.open, val => {
    if (val) showEmptyModal.value = true
  }, { immediate: true })

  function openListModal () {
    showEmptyModal.value = false
    showListModal.value = true
  }

  function confirmSelection () {
    showListModal.value = false
    emit('close')
  }

  function closeAll () {
    showEmptyModal.value = false
    showListModal.value = false
    emit('close')
  }
</script>
<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
