<script setup lang="ts">

import {ref, onMounted} from "vue"
import {usersServices} from "../../services/usersServices"
import type { UserSummary } from "../../types/User";

const users = ref<UserSummary[]>([])
const loading = ref(false)
const error = ref("")

const emit = defineEmits<{
    select: [id: string]
}
>()

async function loadUsers(){
    loading.value = true
    error.value = ""
    console.log("Getting users")

    try {
        users.value = await usersServices.getAll()
        console.log(users.value)
    } catch (err) {
        error.value = "Cant load users"
        console.error(err)
    } finally {
        loading.value = false
    }
}

onMounted(loadUsers)
</script>

<template>
    <section>
        <h2>List of users</h2>
        <button class="btn btn-primary" @click="loadUsers">Refresh list</button>

        <p v-if="loading">Loading users...</p>
        <p v-else-if="error">{{ error }}</p>
        <p v-else-if="users.length === 0">No users found</p>
        <ul class="list-group" v-else>
            <li class="list-group-item" v-for="user in users" :key="user.id">
                <button class="btn btn-dark" @click="emit('select',user.id)">{{ user.UserName }}</button>
            </li>
        </ul>
    </section>
</template>