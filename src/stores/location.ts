import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Location } from '@/types/location';


export const useLocationStore = defineStore('location', () => {
    
    //state
    const location = ref({ longitude: 3, latitude: 51} as Location);

    //action
    function locate_user(){
        if(!navigator.geolocation){
            return;
        }

        navigator.geolocation.getCurrentPosition((geolocation) => {
            console.log(geolocation);
            location.value.latitude = geolocation.coords.latitude;
            location.value.longitude = geolocation.coords.longitude
        }, (error) =>{
            console.log(error);
        })
    }

    return {
        location,
        locate_user,
    };
})