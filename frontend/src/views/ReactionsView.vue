//see on nii basic ja koosneb ühest failist sest vue on tohutu peavalu ja ma ei oska seda keerulisemalt teha ja ma ei saa klassivendade eelnevast koodist ka aru, kui töötab siis ei tasu puudutada.
<script setup lang="ts">
import { ref, onMounted } from "vue";

const API_URL = "http://localhost:8080/reactions";

const reactions = ref<any[]>([]);

onMounted(async () => {
    const res = await fetch(API_URL);
    reactions.value = await res.json();
});
</script>

<template>
    <div>
        <h1>Reactions</h1>
        <table>
            <thead>
                <tr>
                    <th>ReactionID</th>
                    <th>PostID</th>
                    <th>UserID</th>
                    <th>IsComment</th>
                    <th>IsCustomReaction</th>
                    <th>ReactionSourceID</th>
                    <th>Content</th>
                    <th>createdAt</th>
                </tr>
            </thead>
            <tbody style="border: 1px solid black;">
                <tr v-for="r in reactions" :key="r.ReactionID"  style="border: 1px solid black;">
                    <td>{{ r.ReactionID }}</td>
                    <td>{{ r.PostID }}</td>
                    <td>{{ r.UserID }}</td>
                    <td>{{ r.IsComment }}</td>
                    <td>{{ r.IsCustomReaction }}</td>
                    <td>{{ r.ReactionSourceID }}</td>
                    <td>{{ r.Content }}</td>
                    <td>{{ r.createdAt }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>