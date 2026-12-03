<script setup lang="ts">
    import {ref} from "vue"
    import UsersList from "../components/user/UsersList.vue"
    import UserDetails from "@/components/user/UserDetails.vue"

    const selectedUserId = ref<string | null>(null)

    function selectUser(id: string){
        selectedUserId.value = id
    }
</script>

<template>
  <main>
  <br/>
  <div>
    <div class="col-md-10 col-lg-8">
        <div class="card shadow-sm mb-4">
          <div class="card-header bg-dark text-white">Users</div>
          <div class="card-body">
            <UsersList @select="selectUser"/>
          </div>
        </div>
    </div>
    <div v-if="selectedUserId" class="row justify-content-center">
      <div class="col-md-10 col-lg-8">
        <div class="card shadow-sm">
          <div class="card-body">
            <UserDetails v-if="selectedUserId" :user-id="selectedUserId"/>
          </div>
        </div>
      </div>
    </div>
  </div>
  </main>
</template>

