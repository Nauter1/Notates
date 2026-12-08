<script setup lang="ts">
import {ref,watch} from "vue"
import {postsServices} from "../../services/postsServices"
import type { Post } from "../../types/Posts"
import CommentForm from "../reactions/CommentForm.vue"

const props = defineProps<{
    postId: string
}>()

const post = ref<Post | null>(null)
const error = ref("")
const loading = ref(false)
const showCommentForm = ref(false)
const comments = ref<any[]>([])

async function loadPost(id: string){
    post.value = null
    loading.value = true
    error.value = ""
    try{
        post.value = await postsServices.getById(id)
    }
    catch (err){
        error.value = "Cannot get post."
        console.error(err)
    } finally {
        loading.value = false
    }
}

async function loadComments(id: string){
    const res = await fetch("http://localhost:8080/reactions")
    const all = await res.json()
    comments.value = all.filter((r: any) => r.IsComment && r.PostID === id)
}

function onSubmitted(){
    showCommentForm.value = false
    loadComments(props.postId)
}

watch(() => props.postId, (id) => {
    loadPost(id)
    loadComments(id)
}, {immediate: true})
</script>

<template>
    <section>
        <h2>Post details</h2>
        <p v-if="loading">Loading post info..</p>
        <p v-else-if="error">{{ error }}</p>
        <div v-else-if="post">
            <h3>{{ post.PostTitle }}</h3>
            <p>{{ post.ReleaseDate }}</p>
            <p><a :href="post.ContentLink" target="_blank">{{ post.ContentLink }}</a> </p>
            <p>{{ post.PostDescription }}</p>
        </div>
        <div>
            <button @click="showCommentForm = !showCommentForm">Comment</button>
        </div>
        <CommentForm
            v-if="showCommentForm"
            :postId="postId"
            @submitted="onSubmitted"
        />
        <h3>Comments</h3>
        <ul>
            <li v-for="c in comments" :key="c.ReactionID">
                <p>{{ c.Content }}</p>
                <p>{{ c.UserID }} - {{ c.createdAt }}</p>
            </li>
        </ul>
    </section>
</template>