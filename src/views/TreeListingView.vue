<script setup lang="ts">
    import { useTreeStore } from '@/stores/tree';
    import { useLocationStore } from '@/stores/location'
    import { onMounted , computed } from 'vue';

    //create store instance
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    onMounted(() => {
        treeStore.fetch_trees();
        locationStore.locate_user();
    })
</script>

<template>
    <div>
        <h1>this is tree listing page</h1>
        <ul v-if="!treeStore.loading">
            <li v-for="tree in treeStore.trees" :key="tree.id"><img src="tree.image_url">{{tree.name}}</li>
            <!-- <v-img class="image" v-for="tree in treeStore.trees" :key="tree.id" :src="tree.image_url"/> -->
        </ul>
        <div v-else>
            <v-progress-linear color="deep-purple-accent-4" indeterminate rounded height="6"></v-progress-linear>
        </div>
        <div v-if="treeStore.closest_tree">
            {{treeStore.closest_tree.name}}
        </div>
    </div>
    
</template>

<style>

</style>