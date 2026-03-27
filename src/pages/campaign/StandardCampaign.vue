<template>
  <div>

    <div class="d-flex ga-4 mb-4">
      <div
        class="d-flex flex-column align-center"
        style="width: 24px; flex-shrink: 0;"
      >
        <v-avatar
          color="white"
          size="22"
          style="border: 2px solid rgb(var(--v-theme-primary));"
        />
        <v-divider
          class="mt-1"
          thickness="2"
          vertical
        />
      </div>
      <div class="flex-grow-1">
        <v-sheet
          border
          rounded="lg"
        >

          <div class="d-flex align-center px-4 py-3 bg-white">

            <div class="d-flex align-center mr-2" style="width:18px; height:18px;">
              <v-img
                cover
                height="18"
                src="/img/rocket-02.png"
                width="18"
              />
            </div>

            <span class="text-body-2 font-weight-bold">
              Campaign Start
            </span>

          </div>

          <v-divider />

          <div class="px-4 py-1 bg-blue-lighten-5">
            <p class="text-caption text-medium-emphasis mb-0">
              When a lead enters your target audience
            </p>
          </div>
        </v-sheet>
      </div>
    </div>

    <div
      v-for="(step, index) in followUpSteps"
      :key="step.id"
      class="d-flex ga-4 mb-4"
    >
      <div
        class="d-flex flex-column align-center"
        style="width: 24px; flex-shrink: 0;"
      >
        <v-avatar
          color="white"
          size="22"
          style="border: 2px solid rgb(var(--v-theme-primary));"
        />
        <v-divider
          class="mt-1"
          thickness="2"
          vertical
        />
      </div>

      <div class="flex-grow-1">
        <v-sheet
          border
          rounded="lg"
        >

          <div class="d-flex align-center justify-space-between px-4 py-3">
            <div class="d-flex align-center ga-2">
              <div class="mr-2 d-flex align-center" style="width:18px; height:18px;">
                <v-img
                  contain
                  height="18"
                  :src="step.svgSrc"
                  width="18"
                />
              </div>
              <span class="text-body-2 font-weight-bold">{{ step.title }}</span>
            </div>
            <div class="d-flex ga-1">
              <v-btn
                color="grey"
                icon
                size="x-small"
                variant="text"
                @click="editStep(index)"
              >
                <v-img
                  hight="16"
                  src="/svg/pencil-edit-02.svg"
                  width="16"
                />
              </v-btn>
              <v-btn
                color="error"
                icon
                size="x-small"
                variant="text"
                @click="removeStep(index)"
              >
                <v-img
                  hight="16"
                  src="/svg/delete-02.svg"
                  width="16"
                />
              </v-btn>
            </div>
          </div>

          <div class="px-4 pb-3">
            <v-sheet
              border
              class="pa-3"
              color="grey-lighten-5"
              rounded="lg"
            >
              <p class="text-caption text-medium-emphasis mb-3">
                {{ step.message }}
              </p>
              <div class="d-flex ga-2 flex-wrap">
                <v-btn
                  class="btn-gradient"
                  rounded="medium"
                  size="medium"
                  variant="flat"
                  @click="editMessage(index)"
                >
                  Edit Message
                </v-btn>
                <v-btn
                  rounded="medium"
                  size="medium"
                  :style="{
                    color: '#3666EE',
                    borderColor: '#3666EE'
                  }"
                  variant="outlined"
                >
                  <v-img
                    class="mr-2"
                    hight="16"
                    src="/img/magic-wand-01.png"
                    width="16"
                  />

                  Make with AI
                </v-btn>
              </div>
            </v-sheet>
          </div>

          <div
            v-if="index > 0"
            class="px-4 pb-3"
          >
            <v-divider class="mb-3" />
            <div class="d-flex align-center ga-2 flex-wrap">
              <span class="text-caption text-medium-emphasis">Once accepted wait</span>
              <v-text-field
                v-model="step.waitMinutes"
                density="compact"
                hide-details
                style="max-width: 60px;"
                type="number"
                variant="outlined"
              />
              <span class="text-caption text-medium-emphasis">Minutes</span>
              <v-text-field
                v-model="step.waitHours"
                density="compact"
                hide-details
                style="max-width: 60px;"
                type="number"
                variant="outlined"
              />
              <span class="text-caption text-medium-emphasis">Hour</span>
              <v-text-field
                v-model="step.waitDays"
                density="compact"
                hide-details
                style="max-width: 60px;"
                type="number"
                variant="outlined"
              />
              <span class="text-caption text-medium-emphasis">days</span>
            </div>
          </div>
        </v-sheet>
      </div>
    </div>

    <div class="d-flex ga-4 mb-4">
      <div
        class="d-flex flex-column align-center"
        style="width: 24px; flex-shrink: 0;"
      >
        <v-avatar
          color="white"
          size="22"
          style="border: 2px solid rgb(var(--v-theme-primary));"
        />
        <v-divider
          class="mt-1"
          thickness="2"
          vertical
        />
      </div>
      <div class="flex-grow-1">
        <v-sheet
          border
          class="pa-4 cursor-pointer"
          color="grey-lighten-4"
          rounded="lg"
          @click="addFollowUp"
        >
          <div class="d-flex align-center ga-2">
            <v-icon
              size="20"
              :style="{
                color: '#3666EE',
                borderColor: '#3666EE'
              }"
            >
              mdi-plus-circle-outline
            </v-icon>
            <span class="text-body-2 font-weight-medium text-primary">Add new follow-up</span>
          </div>
        </v-sheet>
      </div>
    </div>

    <div class="d-flex ga-4 mb-4">
      <div
        class="d-flex flex-column align-center"
        style="width: 24px; flex-shrink: 0;"
      >
        <v-avatar
          color="white"
          size="22"
          style="border: 2px solid rgb(var(--v-theme-primary));"
        />
      </div>
      <div class="flex-grow-1">
        <v-sheet
          border
          class="pa-4"
          color="blue-lighten-5"
          rounded="lg"
        >
          <div class="d-flex align-center ga-2">
            <v-icon
              size="18"
              :style="{
                color: '#3666EE',
                borderColor: '#3666EE'
              }"
            >
              mdi-minus-circle-outline
            </v-icon>
            <span class="text-body-2 font-weight-bold">End of Campaign</span>
          </div>
        </v-sheet>
      </div>
    </div>

    <div class="d-flex align-center justify-space-between mt-4">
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
          @click="$emit('launch')"
        >
          Launch Campaign
        </v-btn>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  defineEmits(['back', 'save-draft', 'launch'])

  const followUpSteps = ref([
    {
      id: 1,
      title: 'Send LinkedIn Connection Request',
      icon: null,
      svgSrc: '/img/linkedin-01.png',
      message: 'Hi {{first_name}}...',
      waitMinutes: 3,
      waitHours: 3,
      waitDays: 3,
    },
    {
      id: 2,
      title: 'Set Follow-up message',
      icon: null,
      svgSrc: '/svg/link-forward.svg',
      message: 'Hi {{first_name}}...',
      waitMinutes: 3,
      waitHours: 3,
      waitDays: 3,
    },
  ])

  function addFollowUp () {
    followUpSteps.value.push({
      id: Date.now(),
      title: 'Set Follow-up message',
      icon: null,
      svgSrc: '/svg/link-forward.svg',
      message: 'Hi {{first_name}}...',
      waitMinutes: 1,
      waitHours: 0,
      waitDays: 1,
    })
  }

  function removeStep (index: number) {
    followUpSteps.value.splice(index, 1)
  }

  function editStep (_index: number) {
    // open edit modal
  }

  function editMessage (_index: number) {
    // open message editor
  }
</script>

<style scoped>
.btn-gradient {
  background: linear-gradient(239.27deg, #8BA6FF -27.06%, #3762EE 83.4%) !important;
  color: white !important;
}
</style>
