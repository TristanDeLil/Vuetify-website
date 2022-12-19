<script setup lang="ts">
    import { useTreeStore } from '@/stores/singletree';
    import { useLocationStore } from '@/stores/location';
    import { onMounted,ref } from 'vue';
    import { useRoute } from 'vue-router'
    import Trend from "@ddgll/vue3-trend";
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
                categories: treeStore.sensortimes,
            },
            },
        });

    const fetch_timeline24h = function(id : string){
        treeStore.fetch_Sensor24h(id);
    }

    const fetch_timeline7d = function(id : string){
        treeStore.fetch_Sensor7d(id);
    }

    const fetch_timeline31d = function(id : string){
        treeStore.fetch_Sensor31d(id);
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
                    <v-card width="60%" :title=sensor.name :subtitle=sensor.unit variant="tonal" :text=sensor.type.toString()>
                        <v-badge :content=sensor.last_value.value.toString() inline>
                            <v-icon icon="mdi-vuetify" size="x-large"></v-icon>
                        </v-badge>
                        <trend
                            :data="[0, 2, 5, 9, 5, 10, 3, 5, 0, 0, 1, 8, 2, 9, 0]"
                            :gradient="['#6fa8dc', '#42b983', '#2c3e50']"
                            auto-draw
                            smooth
                            >
                        </trend>
                        <v-card-actions>
                            <button @click="fetch_timeline24h(sensor.id)" class="buttonchart">chart 24h</button>
                            <button @click="fetch_timeline7d(sensor.id)" class="buttonchart">chart 7d</button>
                            <button @click="fetch_timeline31d(sensor.id)" class="buttonchart">chart 31d</button>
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

.buttonchart {
    margin-left: 2%;
    margin-right: 2%;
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