import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { Tree } from '@/types/tree';
import type { SingleTree } from '@/types/singletree';
import { Trees } from '@/apis/dust';
import { useLocationStore } from "./location";
import { distance_points } from "@/helpers/location_helper";
import type { SensorValues } from "@/types/sensor";

export const useTreeStore = defineStore('tree', () => {

    // State
    const trees = ref([] as Tree[]);
    const loading = ref(false);
    

    // Action
    async function fetch_trees(){
        loading.value = true;
        Trees.all()
        .then((response) =>{
            //console.log(response)
            trees.value = response.data.data;
            loading.value = false;
        })
        .catch((err) => {
            //console.log(err);
            loading.value = false;
        })
    }

    

    //getter functions
    const closest_tree = computed(() => {
            if(loading.value || trees.value.length === 0){
                return undefined;
            }

            const locationStore = useLocationStore();

            // The Joey way
            let closestTree = trees.value[0];
            let distance = distance_points(closestTree.location, locationStore.location)
            trees.value.forEach(tree => {
                const treeDistance = distance_points(tree.location, locationStore.location)
                if (treeDistance < distance){
                    closestTree = tree;
                    distance = treeDistance;
                }
            })

            /*// js way
                const distances = trees.value.map((tree) => {
                return distance_points(tree.location,locationStore.location)
            })

            const closest = distances.reduce((indexClosestTree, CurrentDistnace ,CurrentIndex) => {
                    if(CurrentDistnace < distances[indexClosestTree]) return CurrentIndex;
                    else return indexClosestTree;
                },
                0
            );
            return trees.value[closest]*/
            return closestTree;
        })

    return{
        trees,
        loading,
        closest_tree,
        fetch_trees,
    }
});