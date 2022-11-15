<script setup lang="ts">

import axios from 'axios';
import {ref , watch , toRefs} from 'vue';
import {Users} from '@/apis/github'

const props = defineProps({
    username: {type: String, default: ''}
})

const profile = ref({});
const error = ref(false);
const loading = ref(false);

const fetch_user = function(){
    loading.value = true;
    error.value = false;
    Users.get(props.username)
    .then((response) => {
        // axios call made succefully and we heve results
        profile.value = response.data;
        loading.value = false
    })
    .catch(() => {
        error.value = true;
        loading.value = false
    })
}

fetch_user();

//we need a watch for the username to re-invoke our API request
const username = toRefs(props).username
watch(username, async(newUsername, oldUsername) => {
    console.log("Fetching profile via watch");
    fetch_user();
})

</script>

<template>
    <div class="bg-white">
        <div v-if="error">
            Could not fetch profile of {{username}}
        </div>
        <div v-else-if="loading">
            <p ><v-icon icon="fa:fas fa-circle-notch fa-spin"></v-icon> .... loading profile ....</p>
        </div>
        <div v-else>
            <h1>{{ profile.login }}</h1>
            <h3>{{ profile.name }}</h3>
            <v-avatar :image="profile.avatar_url" size="300"></v-avatar>
            <ul>
                <li>Number of public repos: <strong>{{ profile.public_repos }}</strong></li>
                <li>Number of followers: <strong>{{ profile.followers }}</strong></li>
            </ul>
        </div>
    </div>
</template>

<style>
.outer {
    width:100%;
    display: flex;
    justify-content: center;
  }
</style>