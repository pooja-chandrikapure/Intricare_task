<template>
  <v-sheet
    border
    class="pa-3 pa-md-4"
    rounded="lg"
  >

    <div class="d-flex align-start justify-space-between flex-column flex-md-row ga-2 mb-3">
      <div class="d-flex align-start ga-2">
        <img
          height="18"
          src="/img/linkedin-01.png"
          width="18"
        >
        <span class="text-caption">
          Find your target audience with
          <a
            class="text-primary text-decoration-none"
            href="https://www.linkedin.com/search/results/people/?sid=4wF"
            rel="noopener noreferrer"
            target="_blank"
          >LinkedIn Search</a>
          or
          <a
            class="text-primary text-decoration-none"
            href="https://www.linkedin.com/premium/products/?upsellOrderOrigin=guest_login_sales_nav&utype=sales_ss"
            rel="noopener noreferrer"
            target="_blank"
          >Sales Navigator</a>
          or
          <a
            class="text-primary text-decoration-none"
            href="https://www.linkedin.com/posts/salestechexpert_technology-prospecting-sales-activity-6863556330968420353-MOrv/"
            rel="noopener noreferrer"
            target="_blank"
          >Post URL</a>
          or
          <a
            class="text-primary text-decoration-none"
            href="https://app.linkedfusion.io/web/login"
            rel="noopener noreferrer"
            target="_blank"
          >Group URL</a>
        </span>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-help-circle-outline"
        size="x-small"
        variant="text"
      >
        Search Guide
      </v-btn>
    </div>

    <v-row
      align="center"
      no-gutters
    >
      <v-col>
        <v-text-field
          v-model="linkedinUrl"
          density="compact"
          hide-details
          placeholder="https://www.linkedin.com/search/results/people/?keywords="
          rounded="lg"
          variant="outlined"
        />
      </v-col>
      <v-col cols="auto">
        <v-btn
          class="ml-2"
          color="#3664EE"
          rounded="lg"
          variant="flat"
          @click="validate"
        >
          Validate
        </v-btn>
      </v-col>
    </v-row>

    <p class="text-caption text-medium-emphasis mt-2 mb-0">
      • Paste the search URL directly from LinkedIn
    </p>
  </v-sheet>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const linkedinUrl = ref('')

  function validate () {
    if (!linkedinUrl.value.includes('linkedin.com')) {
      alert('Please enter a valid LinkedIn URL')
      return
    }
  }
</script>
