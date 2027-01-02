<script setup lang="ts">
import router from '@/router'
import { supabase } from '@/utils/supabaseClient'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

import AuthLayout from '@/components/AuthLayout.vue'
import InputWrapper from '@/components/ui/InputWrapper.vue'
import InputLabel from '@/components/ui/InputLabel.vue'
import Input from '@/components/ui/Input.vue'
import PasswordInput from '@/components/ui/PasswordInput.vue'
import Button from '@/components/ui/Button.vue'

const email = ref('')
const password = ref('')
const errorMessage = ref('')

async function signInWithEmail() {
  errorMessage.value = ''
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  if (error) {
    errorMessage.value =
      error.code === 'invalid_credentials'
        ? 'Incorrect email or password.'
        : 'Something went wrong. Please try again.'
    return
  }
  if (data.user?.role === 'authenticated') {
    email.value = ''
    password.value = ''
    router.push({ name: 'manage' })
  }
}
</script>

<template>
  <AuthLayout title="Log in to Bikefinder Admin">
    <form @submit.prevent="signInWithEmail" class="mb-4 grid grid-cols-1 gap-4">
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
      <PasswordInput
        v-model="password"
        id="password"
        label="Password"
        autocomplete="current-password"
      />
      <p v-if="errorMessage" role="alert" class="text-sm text-red-700">{{ errorMessage }}</p>
      <Button type="submit" class="justify-self-start">Log in</Button>
    </form>
    <RouterLink :to="{ name: 'forgotPassword' }" class="text-link text-sm"
      >Forgot password?</RouterLink
    >
  </AuthLayout>
</template>
