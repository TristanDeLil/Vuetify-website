import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { Tree } from '@/types/tree';
import type { SingleTree } from '@/types/singletree';
import { Trees } from '@/apis/dust';
import { useLocationStore } from "./location";
import { distance_points } from "@/helpers/location_helper";
import type { SensorValues } from "@/types/sensor";
import type { AllSensors } from "@/types/allsensor";

export const useTreeStore = defineStore('singletree', () => {
    //State
    const singleTree = ref([] as SingleTree[]);
    const sensorID = ref("dXuWGVbSDhJdJT6ISkaqE");
    const sensor = ref([] as SensorValues[]);
    const sensorval = ref([] as Number[]);
    const loading = ref(false);
    const allsensors = ref([] as AllSensors[]);

    async function fetch_treeID(id: string){
        loading.value = true;
        Trees.getTree(id)
        .then((response) =>{
            singleTree.value = response.data;
            allsensors.value = response.data.sensors
            loading.value = false;
            console.log(allsensors.value)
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
            loading.value = false;
            sensor.value.forEach(element => {
                sensorval.value.push(element.value)
            });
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
        sensorval,
        loading,
        allsensors,

        fetch_treeID,
        fetch_Sensor,
    }
});