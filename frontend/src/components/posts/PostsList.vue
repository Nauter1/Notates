<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import { postsServices } from '../../services/postsServices';
    import type { PostSummary } from '../../types/Posts'

    const posts = ref<PostSummary[]>([])
    const loading = ref(false)
    const error = ref("")
    const emit = defineEmits<{
        select: [id: string]
    }>()

async function loadPosts(){
    loading.value = true
    error.value = ""

    try {
        posts.value = await postsServices.getAll()
    }
    catch (err) {
        error.value = "Cannot load posts, womp womp :c"
        console.log(err)
    }
    finally{
        loading.value = false
    }
}

onMounted(loadPosts)
</script>

<template>
    <section>
        <h2>Posts</h2>
        <button class="btn btn-primary" @click="loadPosts">Refresh</button>
        <p v-if="loading">Loading posts...</p>
        <p v-else-if="error">{{error}}</p>
        <p v-else-if="posts.length === 0">No posts found</p>
        <ul class="list-group" v-else>
            <li class="list-group-item" v-for="post in posts" :key="post.id">
                <button class="btn btn-dark" @click="emit('select', post.id)">{{ post.PostTitle }}</button><br/>
            </li>
        </ul>
    </section>
</template>