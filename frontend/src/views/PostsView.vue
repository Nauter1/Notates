<script setup lang="ts">

    import { ref } from 'vue'
    
    import PostsList from '../components/posts/PostsList.vue';
    import PostsDetails from '../components/posts/PostsDetails.vue'
    import PostForm from '../components/posts/PostForm.vue'
    import { postsServices } from "../services/postsServices.ts";

    const editing = ref(false)
    const listVersion = ref(0)
    const detailsVersion = ref(0)
    const error = ref("")


    const selectedPostId = ref<string | null>(null)
    import { useAuth } from "@/composables/useAuth.ts"
    const { user, logout } = useAuth()

    function selectPost(id: string){
      selectedPostId.value = id
      editing.value = false
    }
    function createPost(){
      selectedPostId.value = null
      editing.value = true
    }

    function PostSaved(){
      editing.value = false
      listVersion.value++
      detailsVersion.value++
    }

    async function deletePost(){
      if (!selectedPostId.value) return
      if (!confirm("Delete this post?")) return

      error.value = ""

      try{
        await postsServices.delete(selectedPostId.value)
        selectedPostId.value = null
        editing.value = false
        listVersion.value++
      } catch (err) {
        error.value = "Cannot delete this post"
        console.error(err)
      }
    }

</script>

<template>
  <main>
  <br/>
  <div class="row mb-4">
    <div v-if="user" class="col-md-10 mx-auto d-flex justify-content-end">
      <button class="btn btn-success" id="CreatePost" @click="createPost">Add Post</button>
    </div>
  </div>
  <div class="row">
    <div class="col-md-10 mx-auto">
      <p v-if="error">{{ error }}</p>
    </div>
  </div>
  <div>
    <div class="col-md-10 col-lg-8">
        <div class="card shadow-sm mb-4">
          <div class="card-header bg-dark text-white">Posts</div>
          <div class="card-body">
            <PostsList :key="listVersion" @select="selectPost" />
          </div>
        </div>
    </div>
    <div v-if="selectedPostId && !editing" class="row justify-content-center">
      <div class="col-md-10 col-lg-8">
        <div class="card shadow-sm">
          <div class="card-body">
            <PostsDetails :key="`${selectedPostId}-${detailsVersion}`" :post-id="selectedPostId"/>
            <div v-if="user" class="d-flex justify-content-between mt-4">
              <button class="btn btn-warning" @click="editing = true">Edit</button>
              <button class="btn btn-danger" @click="deletePost">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="editing" class="row justify-content-center">
      <div class="col-md-10 col-lg-8">
        <div class="card shadow-sm">
          <div class="card-header bg-dark text-white">Edit Post</div>
          <div class="card-body">
            <PostForm
              :post-id="selectedPostId"
              @saved="PostSaved"
            />
            <div class="d-flex justify-content-start mt-3">
              <button class="btn btn-secondary" @click="editing = false">Cancel Edit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </main>
</template>