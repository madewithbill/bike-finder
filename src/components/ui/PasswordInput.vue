<script setup lang="ts">
import { ref } from 'vue'

import InputWrapper from './InputWrapper.vue'
import InputLabel from './InputLabel.vue'
import Input from './Input.vue'

defineProps<{
  id: string
  label: string
  autocomplete: 'current-password' | 'new-password'
}>()

const model = defineModel<string>({ required: true })
const visible = ref(false)
</script>

<template>
  <InputWrapper>
    <InputLabel :label-for="id">{{ label }}</InputLabel>
    <Input
      v-model="model"
      :id="id"
      :name="id"
      :type="visible ? 'text' : 'password'"
      :autocomplete="autocomplete"
      required
    />
    <button
      type="button"
      :aria-label="visible ? 'Hide password' : 'Show password'"
      @click="visible = !visible"
      class="absolute top-[50%] right-2 translate-y-[-50%] rounded-md border border-neutral-950/20 bg-neutral-100 px-2 py-1 text-xs"
      >{{ visible ? 'Hide' : 'Show' }}</button
    >
  </InputWrapper>
</template>
