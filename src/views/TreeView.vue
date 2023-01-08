<script setup lang="ts">
    import { useTreeStore } from '@/stores/singletree';
    import { useLocationStore } from '@/stores/location';
    import { onMounted,ref,watch } from 'vue';
    import { useRoute } from 'vue-router'
    import Trend from "@ddgll/vue3-trend";
    //import VueApexCharts from "vue3-apexcharts"; 

    const route = useRoute();
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    const dialog = ref(false);

    const fetch_timeline24h = function(id : string){
        treeStore.fetch_Sensor24h(id);
        console.log(treeStore.sensorval);
        console.log(treeStore.options);
    }

    const fetch_timeline7d = function(id : string){
        treeStore.fetch_Sensor7d(id);
        console.log(treeStore.sensorval);
    }

    const fetch_timeline31d = function(id : string){
        treeStore.fetch_Sensor31d(id);
        console.log(treeStore.sensorval);
    }

    watch(
        () => treeStore.singleTree,
        (tree) => {
            console.log('setting the trendlines');
            treeStore.fetch_trendline();
        }
    )  

    onMounted(() => {
        treeStore.fetch_treeID(route.params.id.toString());
    }) 
</script>

<template>
    <div class="bg-white" elevation="21">
        
        <ul v-if="!treeStore.loading">

            <v-row v-for="(sensor,index) in treeStore.allsensors">
                <v-col class="sensorwidget" cols="6" sm="8">
                    <v-card width="60%" :title=sensor.name :subtitle=sensor.unit variant="tonal" :text=sensor.type.toString()>
                        <v-badge :content=sensor.last_value.value.toString() inline>
                            <v-icon icon="mdi-vuetify" size="x-large"></v-icon>
                        </v-badge>
                        <trend
                            :data=treeStore.alltrendline[index]
                            :gradient="['#6fa8dc', '#42b983', '#2c3e50']"
                            auto-draw
                            smooth
                            >
                        </trend>
                        <v-card-actions>
                            <button @click="fetch_timeline24h(sensor.id), dialog = true" class="buttonchart">chart 24h</button>
                            <button @click="fetch_timeline7d(sensor.id), dialog = true" class="buttonchart">chart 7d</button>
                            <button @click="fetch_timeline31d(sensor.id), dialog = true" class="buttonchart">chart 31d</button>
                        </v-card-actions>
                        <v-dialog v-model="dialog">
                            <v-card>
                                <v-card-text v-if="!treeStore.apexloading">
                                    <apexchart class="apexchart" type="line" :options="treeStore.options.chartOptions" :series="treeStore.options.series" ></apexchart>
                                </v-card-text>
                                <v-card-text v-else>
                                    <v-progress-circular class="loadingapex" color="error" indeterminate :size="128" :width="12">fetching data</v-progress-circular>
                                </v-card-text>
                                <v-card-actions>
                                <v-btn color="primary" block @click="dialog = false">Close Histogram</v-btn>
                                </v-card-actions>
                            </v-card>
                        </v-dialog>
                    </v-card>
                </v-col>
            </v-row>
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
    margin-left: 30%;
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

.loadingapex{
    margin-left: 45%;
    margin-right: 45%;
}

#closest{
    margin: 50px;
}
</style>