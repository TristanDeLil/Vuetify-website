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
        seriestest: [{
            name: "value",
            data: [30, 40, 35, 50, 49, 60, 70, 91]
        }],
        chartOptions: {
            chart: {
                id: "vuechart-example",
            },
            },
        });

    const fetch_timeline = function(id : string){
        console.log(`fetch timeline ${id}`)
        treeStore.fetch_Sensor(id);
    }

    onMounted(() => {
        treeStore.fetch_treeID(route.params.id.toString());
    }) 
</script>

<template>
    <div class="bg-white" elevation="21">
        
        <ul v-if="!treeStore.loading">

            <v-row v-for="sensor in treeStore.allsensors" :key="sensor.id">
                <v-col class="sensorwidget">
                    <v-card width="80%" :title=sensor.name :subtitle=sensor.type variant="tonal" :text=sensor.last_value.value.toString()>
                        <v-card-actions>
                            <button @click="fetch_timeline(sensor.id)">time line</button>
                        </v-card-actions>
                    </v-card>
                </v-col>
            </v-row>
            
            <apexchart class="apexchart" type="line" :options="options.chartOptions" :series="options.series" ></apexchart>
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

.sensorwidget {
    width: 50%;
    margin-left: 25%;
}

.apexchart {
    margin: 5%;
    width: 80%; 
    height: 400px;
}

.apexchartwidget {
    margin: 5%;
    width: 10px; 
    height: 10px;
}


#closest{
    margin: 50px;
}
</style>