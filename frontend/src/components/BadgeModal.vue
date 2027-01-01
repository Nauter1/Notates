<script setup lang="ts">
import { ref, onMounted } from "vue"
import { badgesServices } from "../services/badgesServices"
import type { UserBadge, Badge } from "../types/Badges"

const props = defineProps<{
    badge: UserBadge        
}>()

const emit = defineEmits<{
    close: []               
}>()

const details = ref<Badge | null>(null)
const error = ref("")
const loading = ref(false)

onMounted(async () => {
    loading.value = true
    error.value = ""
    try {
        details.value = await badgesServices.getById(props.badge.id)
    } catch (err) {
        error.value = "Cannot load badge details"
        console.error(err)
    } finally {
        loading.value = false
    }
})
</script>

<template>
    <Teleport to="body">
        <div class="badge-modal-overlay" @click.self="emit('close')">
            <div class="card shadow" style="max-width: 420px; width: 90%;">
                <div class="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                    <span>Badge details</span>
                    <button type="button" class="btn btn-sm btn-light" @click="emit('close')">✕</button>
                </div>
                <div class="card-body">
                    <p v-if="loading">Loading badge…</p>
                    <p v-else-if="error" class="text-danger">{{ error }}</p>
                    <div v-else-if="details">
                        <h5><span class="badge bg-primary">{{ details.Title }}</span></h5>
                        <p>{{ details.Description }}</p>
                        <p class="text-muted">
                            Earned {{ new Date(props.badge.DateObtained).toLocaleDateString() }}
                        </p>
                        <hr>
                        <ul class="list-unstyled mb-0">
                            <li v-if="details.isAdmin">Awarded to administrators</li>
                            <li v-if="details.postCount > 0">Requires {{ details.postCount }} posts</li>
                            <li v-if="details.reactionCount > 0">Requires {{ details.reactionCount }} reactions</li>
                            <li v-if="details.isPlusMember">For Plus members</li>
                            <li v-if="details.isVerifiedArtist">For verified artists</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.badge-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}
</style>