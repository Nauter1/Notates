<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useAuth } from "@/composables/useAuth.ts"
import { usersServices } from "@/services/usersServices.ts"
import type { User } from "@/types/User"

const { user } = useAuth()

const profile = ref<User | null>(null)
const myPosts = ref([])          // used in step 6 - aka kui ma lingin reaktsioonid (voibolla) ja postitused profiilidega, et see oleks nagu toeline foorum / social media xd
const error = ref("")
const loading = ref(false)

onMounted(async () => {
  if (!user.value) return   // not logged in → template shows a message
  loading.value = true
  error.value = ""
  try {
    profile.value = await usersServices.getById(user.value.id)
  } catch (err) {
    error.value = "Could not load profile" // mingi error siis show this ja error konsooli ye
    console.error(err)
    console.log("help help help profiil ei tööta helpl help helph hhelp help")
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main>
    <div v-if="!user" class="col-md-6 mx-auto">
      <div class="card shadow-sm"><div class="card-body">
        You need to log in to see your profile.
      </div></div>
    </div>
    <div v-else-if="error" class="alert alert-danger">{{ error }}</div>
    <div v-else-if="loading">Loading…</div>
    <div v-else-if="profile" class="col-md-8 mx-auto">
      <div class="card shadow-sm">
        <div class="card-header bg-dark text-white">{{ profile.UserName }}'s profile</div>
        <div class="card-body">
          <p><strong>Member since:</strong> {{ profile.SignupDate }}</p>
          <p><strong>Bio:</strong> {{ profile.Bio || "No bio yet." }}</p> <!--mmmm siia kuskile tuleb badges-->
        </div>
      </div>
    </div>
  </main>
</template>