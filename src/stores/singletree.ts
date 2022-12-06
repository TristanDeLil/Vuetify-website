import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { SingleTree } from '@/types/singletree';
import { Trees } from '@/apis/dust';
import { useLocationStore } from "./location";
import { distance_points } from "@/helpers/location_helper";
import type { SensorValues } from "@/types/sensor";
import type { AllSensors } from "@/types/allsensor";

export const useTreeStore = defineStore('singletree', () => {
    //State
    const singleTree = ref([] as SingleTree[]);
    const sensor = ref([] as SensorValues[]);
    const sensorval = ref([] as Number[]);
    const sensortimes = ref([] as string[]);
    const loading = ref(false);
    const allsensors = ref([] as AllSensors[]);

    async function fetch_treeID(id: string){
        loading.value = true;
        Trees.getTree(id)
        .then((response) =>{
            singleTree.value = response.data;
            allsensors.value = response.data.sensors
            loading.value = false;
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    async function fetch_Sensor24h(id:string){
        loading.value = true;
        Trees.getSensor24h(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            loading.value = false;
            sensor.value.forEach(element => {
                console.log(Math.round(5.95));
                sensorval.value.push(Math.round(element.value));
                sensortimes.value.push(element.time);
            });
        })
        .catch((err) => {
            loading.value = false;
        })
    }

    async function fetch_Sensor7d(id:string){
        loading.value = true;
        Trees.getSensor7d(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            loading.value = false;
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
        loading.value = true;
        Trees.getSensor31d(id)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            loading.value = false;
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

        fetch_treeID,
        fetch_Sensor24h,
        fetch_Sensor7d,
        fetch_Sensor31d,
    }
});