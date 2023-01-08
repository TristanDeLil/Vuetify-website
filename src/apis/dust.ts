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

    getSensor24h(sensorID: string){
        //alert(`/${this.sensor}/${sensorID}`);
        return Api.get(`/${this.sensor}/${sensorID}?period=24h&every=30m`); // promise
    },

    getSensor7d(sensorID: string){
        //alert(`/${this.sensor}/${sensorID}`);
        return Api.get(`/${this.sensor}/${sensorID}?period=7d`); // promise
    },

    getSensor31d(sensorID: string){
        //alert(`/${this.sensor}/${sensorID}`);
        return Api.get(`/${this.sensor}/${sensorID}?period=31d`); // promise
    }
}