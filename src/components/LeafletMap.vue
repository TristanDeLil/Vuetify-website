<script setup lang="ts">
    import { ref, onMounted , watch } from 'vue';
    import type {PropType} from 'vue';
    import Leaflet, { icon } from 'leaflet';
    import type { Location } from '@/types/location';
    import {DataMarker} from '@/lib/data_marker';
    import { useLocationStore } from '@/stores/location';

    const locationStore = useLocationStore();

    

    const props = defineProps({
        locations: {type: Array as PropType<Location[]>, default: () => []},
        refresh: { type: Number, default: 0 },
    })

    var treeIcon = Leaflet.icon({
        iconUrl: "https://www.iconpacks.net/icons/2/free-tree-icon-1578-thumb.png",

        iconSize:     [20, 40], // size of the icon
        iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
        popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
    });

    const center = ref([51.186917505979025, 3.2031807018500427] as Leaflet.LatLngTuple)
    const zoom = ref(13)    // Max = 19
    const map = ref({
        container: {} as Leaflet.Map,
        markers: {} as Leaflet.LayerGroup,
    })
    
    const setup_leaflet = function() {
        map.value.container = Leaflet.map("map_container").setView(center.value, zoom.value);
        Leaflet.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
            attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap contributors</a>',
            maxZoom: 19,
            }
        ).addTo(map.value.container);

        populate_markers();
    }

    const populate_markers = function() {
        if(map.value.markers) map.value.container.removeLayer(map.value.markers);
        //First create layer group
        map.value.markers = Leaflet.layerGroup();
        //add markers to map
        props.locations.forEach((loc) => {
            (new DataMarker([loc.latitude,loc.longitude], loc, {icon: treeIcon}))
                .bindPopup(loc.name)
                .addTo(map.value.markers) // add to layer group
                .on('click',(event) => {
                console.log(event)
            });
        });
        map.value.markers.addTo(map.value.container);
    }

    // watch(
    //     () => props.locations,
    //     (locations) => {
    //         console.log('Location changed')
    //         console.log(locations)
    //     },
    //     {deep: true}
    // )
    watch(
        () => props.refresh,
        (refresh) => {
            console.log('Locations changed');
            populate_markers(); 
        }
    )

    onMounted(() => {
        console.log("Setting up the Leaflet map");
        locationStore.locate_user();
        center.value = [locationStore.location.latitude,locationStore.location.longitude];
        setup_leaflet();
        console.log(props.locations);
    })
</script>

<template>
    <div>
        <v-sheet>
            <div id="map_container">

            </div>
        </v-sheet>
    </div>
</template>

<style scoped>

#map_container {
    height: 60vh;
}

</style>