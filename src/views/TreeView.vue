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
            data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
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
            <h1>this is tree listing page of {{}}</h1>
            <apexchart width="500" type="line"  :options="options.chartOptions"  :series="options.series"></apexchart>
        </ul>
        <div v-else>
            <v-progress-linear color="deep-purple-accent-4" indeterminate rounded height="6"></v-progress-linear>
        </div>
        <div>id: {{$route.params.id}}</div>
        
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