<script setup lang="ts">
    import { useTreeStore } from '@/stores/tree';
    import { useLocationStore } from '@/stores/location'
    import { onMounted } from 'vue';

    //create store instance
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    onMounted(() => {
        treeStore.fetch_trees();
        locationStore.locate_user();
    })

</script>

<template>
    <div class="bg-white" elevation="21">
        <h1>this is tree listing page</h1>
        <ul v-if="!treeStore.loading">
            <li v-for="tree in treeStore.trees" :key="tree.id">
                <router-link :to="{ path: `tree/${tree.id}`}"><button class="image"><img class="image" :src="tree.image_url"></button></router-link>{{tree.name}}
            </li>
        </ul>
        <div v-else>
            <v-progress-linear color="deep-purple-accent-4" indeterminate rounded height="6"></v-progress-linear>
        </div>
        
        <div id="closest" v-if="treeStore.closest_tree">
            <p>the closest tree of the four is the {{treeStore.closest_tree.name}}</p>
        </div>
    </div>
</template>

<style>
.image {
    width: 100px;
    height: 100px;
}

#closest{
    margin: 50px;
}
</style>