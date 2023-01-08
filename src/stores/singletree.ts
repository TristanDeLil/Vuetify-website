import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { SingleTree } from '@/types/singletree';
import { Trees } from '@/apis/dust';
import type { SensorValues } from "@/types/sensor";
import type { AllSensors } from "@/types/allsensor";

export const useTreeStore = defineStore('singletree', () => {
    //State
    const singleTree = ref([] as SingleTree[]);
    const sensor = ref([] as SensorValues[]);
    const sensortrend = ref([] as SensorValues[]);
    const trendline = ref([] as Number[]);
    const alltrendline = ref([] as any);
    const sensorval = ref([] as Number[]);
    const sensortimes = ref([] as string[]);
    const allsensors = ref([] as AllSensors[]);
    const loading = ref(false);
    const apexloading = ref(false);
    
    var options = ref({
        series: [{
          data: sensorval.value
      }],
      chartOptions: {
          chart: {
              id: "vuechart-example",
          },
          xaxis: {
              categories: sensortimes.value,
          },
          },
    });

    async function fetch_treeID(id: string){
        loading.value = true;

        singleTree.value = [];
        sensor.value = [];
        sensortrend.value = [];
        trendline.value = [];
        alltrendline.value = [];
        sensorval.value = [];
        sensortimes.value = [];
        allsensors.value = [];

        Trees.getTree(id)
        .then((response) =>{
            singleTree.value = response.data;
            allsensors.value = response.data.sensors;
            loading.value = false;
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    async function fetch_trendline(){
        loading.value = true;
        trendline.value = [];
        sensortrend.value = [];
        alltrendline.value = [];
        console.log("trendline");

        for (let index = 0; index < allsensors.value.length; index++) {
            var sensor = allsensors.value[index];
            
            Trees.getSensor24h(sensor.id)
            .then((response) =>{
                console.log("response data");
                console.log(response.data.values);

                sensortrend.value = response.data.values;
                sensortrend.value.forEach(element => {
                    trendline.value.push(Math.round(element.value));
                    
                });
                console.log("adding trendline");
                console.log(trendline.value);
                alltrendline.value.push(trendline.value);
                trendline.value = [];
            })
            .catch((err) => {
                loading.value = false;
            })
        }
        console.log("all trendlines")
        console.log(alltrendline.value)
        loading.value = false;
    }

    async function fetch_Sensor24h(id:string){
        apexloading.value = true;
        sensorval.value = [];
        sensortimes.value = [];

        Trees.getSensor24h(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            apexloading.value = false;
            sensor.value.forEach(element => {
                sensorval.value.push(Math.round(element.value));
                sensortimes.value.push(element.time);
            });
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    async function fetch_Sensor7d(id:string){
        apexloading.value = true;
        sensorval.value = [];
        sensortimes.value = [];

        Trees.getSensor7d(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            apexloading.value = false;
            sensor.value.forEach(element => {
                sensorval.value.push(Math.round(element.value));
                sensortimes.value.push(element.time);
            });
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    async function fetch_Sensor31d(id:string){
        apexloading.value = true;
        sensorval.value = [];
        sensortimes.value = [];

        Trees.getSensor31d(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            apexloading.value = false;
            sensor.value.forEach(element => {
                sensorval.value.push(Math.round(element.value));
                sensortimes.value.push(element.time);
            });
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    return{
        singleTree,
        sensor,
        sensorval,
        sensortimes,
        loading,
        allsensors,
        apexloading,
        options,
        alltrendline,

        fetch_treeID,
        fetch_Sensor24h,
        fetch_Sensor7d,
        fetch_Sensor31d,
        fetch_trendline,
    }
});