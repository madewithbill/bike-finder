<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <main id="main" aria-labelledby="main-heading">
    <div class="grid w-full items-start lg:grid-cols-2">
      <div class="sticky top-12 hidden h-[calc(100dvh-3rem)] bg-neutral-100 lg:block">
        <img class="size-full object-cover" src="../assets/images/login-hero.avif" alt="" />
      </div>
      <div
        class="grid size-full max-w-130 grid-cols-1 gap-8 justify-self-center px-4 py-12 sm:px-8"
      >
        <div class="self-center">
          <h1 id="main-heading" class="mb-6!">{{ title }}</h1>
          <slot></slot>
        </div>
      </div>
    </div>
  </main>
</template>
