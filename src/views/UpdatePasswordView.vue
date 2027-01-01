<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { supabase } from '@/utils/supabaseClient'

import AuthLayout from '@/components/AuthLayout.vue'
import PasswordInput from '@/components/ui/PasswordInput.vue'
import Button from '@/components/ui/Button.vue'

const password = ref('')
const submitting = ref(false)
const updated = ref(false)
const errorMessage = ref('')

async function updatePassword() {
  errorMessage.value = ''
  submitting.value = true
  const { error } = await supabase.auth.updateUser({ password: password.value })
  submitting.value = false

  if (error) {
    if (error.code === 'weak_password') {
      // Supabase's message lists the project's password requirements
      errorMessage.value = error.message
    } else if (error.code === 'same_password') {
      errorMessage.value = 'Your new password must be different from your current one.'
    } else {
      errorMessage.value = 'Something went wrong. Please try again.'
    }
    return
  }
  password.value = ''
  updated.value = true
}
</script>

<template>
  <AuthLayout title="Choose a new password">
    <template v-if="updated">
      <p role="status" class="mb-4">Your password has been updated.</p>
      <RouterLink :to="{ name: 'manage' }" class="text-link text-sm">Continue to admin</RouterLink>
    </template>
    <form v-else @submit.prevent="updatePassword" class="grid grid-cols-1 gap-4">
      <PasswordInput
        v-model="password"
        id="new-password"
        label="New password"
        autocomplete="new-password"
      />
      <p v-if="errorMessage" role="alert" class="text-sm text-red-700">{{ errorMessage }}</p>
      <Button type="submit" :disabled="submitting" class="justify-self-start"
        >Update password</Button
      >
    </form>
  </AuthLayout>
</template>
