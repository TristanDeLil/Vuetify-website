import axios from 'axios'

const api = axios.create({
    /*baseURL: import.meta.env.VITE_DUST_API,
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
    }*/
    baseURL: '/githubapi'
});

const Users = {
    resource: 'users',

    get(username : string){
        // Returns a promise
        return api.get(`/${this.resource}/${username}`);
    }
}

export { Users }