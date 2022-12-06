<script setup lang="ts">
    import { useTreeStore } from '@/stores/singletree';
    import { useLocationStore } from '@/stores/location'
    import { onMounted,ref } from 'vue';
    import { useRoute } from 'vue-router'
    //import VueApexCharts from "vue3-apexcharts"; 

    const route = useRoute();
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    var options = ref({
          series: [{
            name: "value",
            data: treeStore.sensorval
        }],
        chartOptions: {
            chart: {
                id: "vuechart-example",
            },
            xaxis: {
                
            },
            },
        });   
    onMounted(() => {
        treeStore.fetch_treeID(route.params.id.toString());
        treeStore.fetch_Sensor();
    }) 
</script>

<template>
    <div class="bg-white" elevation="21">
        
        <ul v-if="!treeStore.loading">
            <div v-for="sensor in treeStore.allsensors" :key="sensor.id">
                <h3>{{sensor.name}}</h3>
                <p>{{sensor.type}}</p>
                <p>{{sensor.last_value}}</p>
            </div>
            <apexchart width="500" type="line"  :options="options.chartOptions"  :series="options.series"></apexchart>
        </ul>
        <div v-else>
            <v-progress-linear color="deep-purple-accent-4" indeterminate rounded height="6"></v-progress-linear>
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