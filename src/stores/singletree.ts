import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { Tree } from '@/types/tree';
import type { SingleTree } from '@/types/singletree';
import { Trees } from '@/apis/dust';
import { useLocationStore } from "./location";
import { distance_points } from "@/helpers/location_helper";
import type { SensorValues } from "@/types/sensor";

export const useTreeStore = defineStore('singletree', () => {
    //State
    const singleTree = ref([] as SingleTree[]);
    const sensorID = ref("TPh5m98N0ZJOMScChtVR-");
    const sensor = ref([] as SensorValues[]);
    const sensorValues = ref([]);
    const loading = ref(false);

    async function fetch_treeID(id: string){
        loading.value = true;
        Trees.getTree(id)
        .then((response) =>{
            singleTree.value = response.data;
            loading.value = false;
            //console.log(response.data)
            //console.log(singleTree.value)
        })
        .catch((err) => {
            //console.log(err);
            loading.value = false;
        })
    }

    async function fetch_Sensor(){
        loading.value = true;
        Trees.getSensor(sensorID.value)
        .then((response) =>{
            //console.log(response.data)
            sensor.value = response.data.values;
            console.log(sensor.value)
            loading.value = false;
            sensor.value.forEach(element => {
                sensorValues.value.push(element.value.toString);
            });
            console.log(sensorValues.value)
        })
        .catch((err) => {
            //console.log(err);
            loading.value = false;
        })
    }

    return{
        singleTree,
        sensorID,
        sensor,
        sensorValues,
        loading,

        fetch_treeID,
        fetch_Sensor,
    }
});