<script setup lang="ts">
    import { useTreeStore } from '@/stores/tree';
    import { useLocationStore } from '@/stores/location'
    import type { Location } from '@/types/location';
    import LeafletMapVue from '@/components/LeafletMap.vue';
    import { onMounted , ref , watch , computed} from 'vue';

    //create store instance
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    const refresh = ref(0);

    const locations = ref([
        //{ id: '1', name: 'VIVES Xaverianen', latitude: 51.18721897883223, longitude: 3.2029320966172814 },
        //{ id: '2', name: 'Frituur Bosrand', latitude: 51.187986416742454, longitude: 3.209243333778497 },
        //{ id: '3', name: 'VIVES Station', latitude: 51.1940399495556, longitude: 3.2180740271685564 },
    ] as Location[]);

    const addLocation = function() {
            treeStore.trees.forEach((tree) => {
                locations.value.push({
                    id: tree.id,
                    name: tree.name,
                    latitude: tree.location.latitude,
                    longitude: tree.location.longitude,
                })
            });
            refresh.value++;
            console.log("adding markers or some shit");
        }
    
    watch(
        () => treeStore.trees,
        (tree) => {
            console.log('Locations changed');
            addLocation();
            refresh.value++;
        }
    )    
    
    onMounted(() => {
        treeStore.fetch_trees();
        console.log("getting trees");
        console.log(treeStore.trees);
        locationStore.locate_user();
    })

</script>

<template>
    
    <h1>this is tree map</h1>
    <div class="map"  v-if="!treeStore.loading">
        <leaflet-map-vue :locations="locations" :refresh="refresh"/>
    </div>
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