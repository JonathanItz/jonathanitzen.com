<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <WorkSection v-if="profile.projects.length" />
    <ContactSection />
  </div>
</template>
