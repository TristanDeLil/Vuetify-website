import axios from "axios";

const Api = axios.create({
    baseURL: 'https://dust.devbitapp.be/api'
});

export const Trees = {
    resource: 'trees',
    sensor: 'sensors',
    all() {
        return Api.get(`/${this.resource}`); // promise
    },

    getTree(id: string){
        //alert(`/${this.resource}/${id}`);
        return Api.get(`/${this.resource}/${id}`); // promise
    },

    getSensor(sensorID: string){
        //alert(`/${this.sensor}/${sensorID}`);
        return Api.get(`/${this.sensor}/${sensorID}?period=24h`); // promise
    }
}