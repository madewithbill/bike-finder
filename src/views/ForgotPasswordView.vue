<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { supabase } from '@/utils/supabaseClient'

import AuthLayout from '@/components/AuthLayout.vue'
import InputWrapper from '@/components/ui/InputWrapper.vue'
import InputLabel from '@/components/ui/InputLabel.vue'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'

const route = useRoute()
const router = useRouter()

const email = ref('')
const submitting = ref(false)
const emailSent = ref(false)
const errorMessage = ref(
  route.query.invalidLink ? 'That reset link is invalid or has expired. Request a new one.' : '',
)

async function sendResetLink() {
  errorMessage.value = ''
  submitting.value = true
  const { error } = await supabase.auth.resetPasswordForEmail(email.value, {
    redirectTo: window.location.origin + router.resolve({ name: 'updatePassword' }).href,
  })
  submitting.value = false

  if (error) {
    errorMessage.value =
      error.status === 429
        ? 'Too many attempts. Please try again later.'
        : 'Something went wrong. Please try again.'
    return
  }
  emailSent.value = true
}
</script>

<template>
  <AuthLayout title="Reset your password">
    <!-- Worded so it doesn't reveal whether an account exists -->
    <p v-if="emailSent" role="status" class="mb-4"
      >If an account exists for {{ email }}, a reset link is on its way.</p
    >
    <form v-else @submit.prevent="sendResetLink" class="mb-4 grid grid-cols-1 gap-4">
      <InputWrapper>
        <InputLabel label-for="email">Email</InputLabel>
        <Input
          v-model="email"
          id="email"
          name="email"
          type="email"
          autocomplete="username"
          required
        />
      </InputWrapper>
      <p v-if="errorMessage" role="alert" class="text-sm text-red-700">{{ errorMessage }}</p>
      <Button type="submit" :disabled="submitting" class="justify-self-start"
        >Send reset link</Button
      >
    </form>
    <RouterLink :to="{ name: 'login' }" class="text-link text-sm">Back to log in</RouterLink>
  </AuthLayout>
</template>
