<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useAuth } from "@/composables/useAuth.ts"
import { usersServices } from "@/services/usersServices.ts"
import type { User } from "@/types/User"
import { badgesServices } from "@/services/badgesServices"
import type { UserBadge } from "@/types/Badges"
import BadgeModal from "@/components/BadgeModal.vue"

const { user } = useAuth()

const profile = ref<User | null>(null)
const myPosts = ref([])          // used in step 6 - aka kui ma lingin reaktsioonid (voibolla) ja postitused profiilidega, et see oleks nagu toeline foorum / social media xd
const error = ref("")
const loading = ref(false)
const badges = ref<UserBadge[]>([])

const editingBio = ref(false)      
const bioInput = ref("")           
const savingBio = ref(false)       
const bioError = ref("")           

const avatarInput = ref<HTMLInputElement | null>(null)
const avatarError = ref("")
const API_URL = import.meta.env.VITE_BACKEND_URL

const selectedBadge = ref<UserBadge | null>(null)

onMounted(async () => {
  if (!user.value) return   // not logged in → template shows a message
  loading.value = true
  error.value = ""
  try {
    profile.value = await usersServices.getById(user.value.id)
    badges.value = await badgesServices.getByUser(user.value.id)
  } catch (err) {
    error.value = "Could not load profile" // mingi error siis show this ja error konsooli ye
    console.error(err)
    console.log("help help help profiil ei tööta helpl help helph hhelp help")
  } finally {
    loading.value = false
  }
})

function startBioEdit() {
  bioInput.value = profile.value?.Bio ?? ""   // prefill with current bio (or empty)
  bioError.value = ""
  editingBio.value = true
}

async function saveBio() {
  if (!user.value) return
  savingBio.value = true
  bioError.value = ""
  try {
    await usersServices.updateBio(user.value.id, bioInput.value)
    if (profile.value) profile.value.Bio = bioInput.value   
    editingBio.value = false
  } catch (err) {
    bioError.value = "Could not save bio"
    console.error(err)
  } finally {
    savingBio.value = false
  }
}

async function uploadAvatar(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !user.value) return
  avatarError.value = ""
  try {
    const result = await usersServices.updateAvatar(user.value.id, file)
    if (profile.value) profile.value.AvatarURL = result.AvatarURL
  } catch (err) {
    avatarError.value = "Could not upload picture, what the hell bucko"
    console.error(err)
  } finally {
    input.value = ""
  }
}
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
          <div class="d-flex align-items-center mb-3">
            <img v-if="profile.AvatarURL" :src="API_URL + profile.AvatarURL"
                 class="rounded-circle me-3" width="96" height="96" alt="Profile picture">
            <div v-else class="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3"
                 style="width:96px;height:96px">
              <span class="fs-4 text-white">{{ profile.UserName.charAt(0).toUpperCase() }}</span>
            </div>
            <div>
              <input ref="avatarInput" type="file" class="d-none"
                     accept="image/png,image/jpeg,image/webp,image/gif"
                     @change="uploadAvatar">
              <button class="btn btn-sm btn-outline-secondary" @click="avatarInput?.click()">
                Change picture
              </button>
              <p v-if="avatarError" class="text-danger mb-0 mt-1">{{ avatarError }}</p>
            </div>
          </div>
          <p><strong>Member since:</strong> {{ profile.SignupDate }}</p>
          <div v-if="editingBio">
            <textarea class="form-control mb-2" v-model="bioInput" rows="3"></textarea>
            <p v-if="bioError" class="text-danger mb-0">{{ bioError }}</p>
            <button class="btn btn-success btn-sm me-2" :disabled="savingBio" @click="saveBio">
              {{ savingBio ? "Saving…" : "Save" }}
            </button>
            <button class="btn btn-secondary btn-sm" @click="editingBio = false">Cancel</button>
          </div>
          <div v-else>
            <p class="mb-1"><strong>Bio:</strong> {{ profile.Bio || "No bio yet." }}</p>
            <button class="btn btn-sm btn-outline-secondary" @click="startBioEdit">Edit bio</button>
          </div>
        </div>
      </div>
      <div class="card shadow-sm mt-4">
        <div class="card-header bg-dark text-white">Badges</div>
        <div class="card-body">
          <div v-if="profile.AccountType === 'admin'" class="mb-3">
            <span class="badge bg-danger">Administrator</span>
            <p class="text-muted mb-0">This account helps run Notates.</p>
          </div>
          <div v-for="badge in badges" :key="badge.id" class="mb-3">
            <button type="button" class="badge bg-primary border-0" @click="selectedBadge = badge">
              {{ badge.Title }}
            </button>
            <p class="text-muted mb-0">Earned {{ new Date(badge.DateObtained).toLocaleDateString() }}</p>
          </div>
          <p v-if="badges.length === 0" class="text-muted mb-0">No badges yet</p>
        </div>
      </div>
    </div>
    <BadgeModal v-if="selectedBadge" :badge="selectedBadge" @close="selectedBadge = null" />
  </main>
</template>