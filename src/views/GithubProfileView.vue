<script setup lang="ts">
import GithubProfile from '@/components/GithubProfile.vue';
import SearchUsername from '@/components/SearchUsername.vue';
import {ref} from 'vue';

const username = ref('TristanDeLil')

const setUsername = function(un : string){
    console.log(`Need to search for ${un}`)
    username.value = un
}

</script>

<template>
    <div class="bg-white text-center">
        <GithubProfile :username="username"/>
        <hr />
        <SearchUsername v-model="username"/>
    </div>
</template>

<style>
.outer {
    width:100%;
    display: flex;
    justify-content: center;
  }
</style>