<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ postId: string }>();
const emit = defineEmits<{ (e: "submitted"): void }>();

const API_URL = "http://localhost:8080/reactions/comment";

const content = ref("");

async function submit() {
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Content: content.value, PostID: props.postId }),
    });
    content.value = "";
    emit("submitted");
}
</script>

<template>
    <div>
        <textarea v-model="content"></textarea>
        <button @click="submit">Send</button>
    </div>
</template>