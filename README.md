# Mobile Apps - Assignment - API - Captcha - Progress - Vuetify

## introduction

This is the repostory of Tristan. this is a website that combines some of my previous work in to one big project and add the tree list and map pages to it. I made use of vuetify 3 for the components which you will see a lot of in this porject.

### contains

* Home page
* TODO Listing
* Funny Captcha component
* Progress Bar
* GitHub API
* Chuck Norris Question
* tree list page
* indivdual tree information
* about page

## Home page

Home page is what greets the user when they open my website.
contains small info about each page and a carousell component to give the user more of a idea of what the page is about.
the images change every 5 secondes.

![Home image](./img/home.PNG)

### home page component 

```ts
<script setup lang='ts'>
import { defineComponent,ref } from 'vue'

// Logo
const slides = ref([
                  {
                    src: "https://i.pinimg.com/originals/ef/8b/bd/ef8bbd4554dedcc2fd1fd15ab0ebd7a1.gif",
                    Title:"ProgressBar",
                    text: "Page that contains a progress bar that goes from 100 to 0. press start countdown and reset to reset the progress bar",
                  },
                  {
                    src: "https://caknowledge.com/wp-content/uploads/2022/05/Chuck-Norris-Net-Worth-100-million.jpg",
                    Title:"Chuck Norris",
                    text: "Only true chuck norris fans will spot the wrong answer on the first try. select your answer by clicking on the false button",
                  },
                  {
                    src: "data:image/jpeg;base64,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",
                    Title:"Github",
                    text: "Lookup any Github user , see their amount of public repos and followers. simply type the name in and click search",
                  },
                  {
                    src: "https://i.ytimg.com/vi/zQawXvCd-fs/maxresdefault.jpg",
                    Title:"Funny captcha",
                    text: "check if your really a normal person. select all the programming language",
                  },
                  {
                    src: "data:image/png;base64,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",
                    Title:"ToDo",
                    text: "a simple ToDo list. click on a item to remove it.",
                  },
                  {
                    src: "data:image/jpeg;base64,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",
                    Title:"TreeLisiting",
                    text: "shows a map with all the vives trees, click on the menu below to see more info",
                  },
]);
</script>

<template>
  <v-container class="container">
    <v-row class="text-center">
      <v-col class="mb-4">
        <v-carousel :show-arrows="false" cover cycle interval="5000">
          <v-carousel-item
            v-for="(slide, i) in slides"
            :key="i"
            :src="slide.src"
          >
          </v-carousel-item>
        </v-carousel>
        <h1 class="display-2 font-weight-bold">
          Welcome to combined
        </h1>

        <h4>Home screen gives a overview of the mine projects</h4>

      </v-col>
      <v-expansion-panels>
        <v-expansion-panel 
          v-for="(slide, i) in slides" :key="i"
          :title= slide.Title
          :text= slide.text
          :readonly=true
        >
        </v-expansion-panel>
      </v-expansion-panels>
    </v-row>
  </v-container>
</template>


<style>
.container {
  color: whitesmoke;
}
</style>
```

### home page view

```ts
<template>
  <hello-world />
</template>

<script lang="ts">
import { defineComponent } from 'vue';

// Components
import HelloWorld from '../components/HelloWorld.vue';

export default defineComponent({
  name: 'HomeView',

  components: {
    HelloWorld,
  },
});
</script>
```

## TODO Listing

A simple page where the user can add items to the list and remove them by clicking on the item itself.

### TODO page component

```ts
<script setup lang="ts">
    import { ref } from 'vue';

    const todoList = ref(["go to work","get milk","pick up garry"]);
    const addlist = ref("");

    function list_click(index: number){
        todoList.value.splice(index,1);
    }

    function list_Add(){
        todoList.value.push(addlist.value);
        addlist.value = "";
    }
</script>

<template>
    <div>
        <v-row class="outer">
            <v-col cols="1" sm="6" class="text-center">

                <v-sheet class="pa-8 bg-white text-center" elevation="21">
                    <v-row v-for="(q,i) in todoList" :key="i" @click="todoList.splice(i,1);">
                        <v-col cols="18">
                            <p>{{ q }}</p>
                        </v-col>
                    </v-row>
                </v-sheet>

                <v-sheet class="pa-8 text-center">
                    <v-row>
                        <v-col cols="18">
                            <v-text-field type="text" label="item" variant="outlined" v-model="addlist"></v-text-field> 
                            <v-btn class="ma-2" color="red"  @click="list_Add">add item todo list<v-icon end icon="mdi-checkbox-marked-circle"></v-icon></v-btn>
                        </v-col>
                    </v-row>
                </v-sheet>

            </v-col>
        </v-row>
    </div>
</template>

<style scoped>
.outer {
  width:100%;
  display: flex;
  justify-content: center;
}
</style>
```

### TODO page view

```ts
<script setup lang="ts">
    import ToDo from '@/components/ToDo.vue'
</script>

<template>
    <ToDo />
</template>
```

## Funny Captcha

The captcha page checks if the user has some programming knowledge,
by selecting which of the 4 options isn't a programming language.

![Funny image](./img/captcha.PNG)

### funnycaptcha componentent

```ts
<script setup lang="ts">
import { onMounted, ref } from 'vue'
const emit = defineEmits(['correct', 'incorrect']);
// const props = defineProps(['seconds'])
const props = defineProps({
  seconds: {
    type: [Number, String],
    required: false,
    default: 0
  }
})
const captchaElements = ref([
  {
    image: 'https://banner2.cleanpng.com/20180412/kye/kisspng-python-programming-language-computer-programming-language-5acfdc3636bac7.8891188615235717662242.jpg',
    isSelected: false,
    isFunny: true,
  },
  {
    image: 'https://e7.pngegg.com/pngimages/46/626/png-clipart-c-logo-the-c-programming-language-computer-icons-computer-programming-source-code-programming-miscellaneous-template.png',
    isSelected: false,
    isFunny: true,
  },
  {
    image: 'https://cacm.acm.org/system/assets/0003/2653/092618_Kackr.io_Cobol.large.jpg?1537981861&1537981860',
    isSelected: false,
    isFunny: true,
  },
  {
    image: 'https://cdn.pixabay.com/photo/2017/08/05/11/16/logo-2582748_960_720.png',
    isSelected: false,
    isFunny: false,
  }
])

const confirm = function() {
  // console.log("User clicked the confirm button");
  const isCorrect = captchaElements.value.reduce(
    (result, captchaObj) => result && (captchaObj.isFunny === captchaObj.isSelected),
    true
  )
// sum of all elements
//const sumWithInitial = array1.reduce(
//(previousValue, currentValue) => previousValue + currentValue,
//initialValue
// );
  // console.log(`IsCorrect? ${isCorrect}`);
  emit(isCorrect ? 'correct' : 'incorrect');
  // emit('confirm', { result: isCorrect });
}
const secondsLeft = ref(props.seconds as number);
onMounted(() => {
  console.log("On Mounted ...")
  if (props.seconds > 0) {
    const timer = setInterval(() => {
      secondsLeft.value--;
      if (secondsLeft.value <= 0) {
        clearInterval(timer);
        confirm();
      }
    }, 1000);
  }
})
</script>

<template>
  <div class="bg-white">
    <v-row class="text-center">
        <v-col>
          <p v-if="props.seconds > 0">
          select the programming languages
          </p>
          <p v-if="props.seconds > 0">
          You have {{ secondsLeft }} seconds left to decide if you're human.
          </p>
        </v-col>
      </v-row>
      <v-row>
        <v-col col="12" sm="8">
          <v-sheet class="ma-1 pa-1">
            <v-img class="image" v-for="(item, i) in captchaElements" :src="item.image" :key="`cpt${i}`" :class="{selected: item.isSelected}" @click="item.isSelected=!item.isSelected"/>
          </v-sheet>
        </v-col>
      </v-row>
    <v-row>
        <v-col>
          <v-btn class="ma-2" color="primary"  @click="confirm">Verify Captcha<v-icon end icon="mdi-checkbox-marked-circle"></v-icon></v-btn>
        </v-col>
    </v-row>
    </div>
</template>

<style scoped>
.image {
  width: 100px;
  height: 100px;
  margin: 6px;
  border: solid grey 4px;
}
.selected {
  border: solid lime 4px;
}
</style>

```

### funnycaptcha page view

```ts
<script setup lang="ts">
  import FunnyCaptcha from '@/components/FunnyCaptcha.vue'
  import { ref } from 'vue'
  const showCaptcha = ref(true)
  const isCaptchaCorrect = ref(false)
  const processCaptcha = function(result : boolean) {
    // console.log(`Captcha = ${result}`);
    isCaptchaCorrect.value = result;
    showCaptcha.value = false;
  }
</script>

<template class="template">
  <h1 class="outer">Captcha View</h1>
  <div class="outer">
    
    <FunnyCaptcha
        v-if="showCaptcha"
        @correct="processCaptcha(true)"
        @incorrect="processCaptcha(false)"
        seconds="100"
    />

    <template v-else class="bg-surface-variant">
      <p v-if="isCaptchaCorrect">Oooofff at least you are sentient</p>
      <p v-else>Oh sorry, no place for robots here !</p>
    </template>
  </div>
</template>

<style scoped>
.outer {
  width:100%;
  display: flex;
  justify-content: center;
  color: whitesmoke;
}
</style>
```

## Progress Bar

A simple progressbar that counts down from 100 to 0.
user can start and reset it via two buttons.

![progress image](./img/progressbar.PNG)

### progressbar componentent

```ts
<script lang="ts">
export default {
  data () {
    return {
      value: 100,
      bufferValue: 1,
      interval: 0,
    }
  },

  beforeUnmount () {
    clearInterval(this.interval)
  },

  methods: {
    startBuffer () {
      clearInterval(this.interval)

      this.interval = setInterval(() => {
        this.value -= 1
        //this.bufferValue += Math.random() * (15 - 5) + 6
      }, 100)
    },
    reset(){
        this.value = 100;
    }
  },
}
</script>

<template>
    <div>
        <div>
            <v-progress-linear v-model="value" height="10" :buffer-value="bufferValue"  striped color="deep-orange">
              <strong>{{ Math.ceil(value) }}%</strong>
            </v-progress-linear>
            <v-btn class="ma-2" color="red"  @click="startBuffer">start count down</v-btn>
            <v-btn class="ma-2" color="green"  @click="reset">reset count down</v-btn>
        </div>
        <div width="50px" height="50px" color="red">

        </div>
    </div>
</template>

<style scoped>
.out{
    width: 100px;
    height: 10px;
    color: black;
}
</style>
```

### progressbar page view

```ts
<script setup lang="ts">
    import progressbar from '@/components/ProgressBar.vue'
</script>

<template>
    <progressbar />
</template>

```

## GitHub API

Allows the user to lookup any Github user and see some details from their account.

![github image](./img/github.PNG)

### github page componentent

```ts
<script setup lang="ts">
import GithubProfile from '@/components/GithubProfile.vue';
import SearchUsername from '@/components/SearchUsername.vue';
import {ref} from 'vue';

const username = ref('TristanDeLil')

const setUsername = function(un : string){
    console.log(`Need to search for ${un}`)
    username.value = un
}

</script>

<template>
    <div class="bg-white text-center">
        <GithubProfile :username="username"/>
        <hr />
        <SearchUsername v-model="username"/>
    </div>
</template>

<style>
.outer {
    width:100%;
    display: flex;
    justify-content: center;
  }
</style>
```

### githubprofile componentent

```ts
<script setup lang="ts">

import axios from 'axios';
import {ref , watch , toRefs} from 'vue';
import {Users} from '@/apis/github'

const props = defineProps({
    username: {type: String, default: ''}
})

const profile = ref({});
const error = ref(false);
const loading = ref(false);

const fetch_user = function(){
    loading.value = true;
    error.value = false;
    Users.get(props.username)
    .then((response) => {
        // axios call made succefully and we heve results
        profile.value = response.data;
        loading.value = false
    })
    .catch(() => {
        error.value = true;
        loading.value = false
    })
}

fetch_user();

//we need a watch for the username to re-invoke our API request
const username = toRefs(props).username
watch(username, async(newUsername, oldUsername) => {
    console.log("Fetching profile via watch");
    fetch_user();
})

</script>

<template>
    <div class="bg-white">
        <div v-if="error">
            Could not fetch profile of {{username}}
        </div>
        <div v-else-if="loading">
            <p ><v-icon icon="fa:fas fa-circle-notch fa-spin"></v-icon> .... loading profile ....</p>
        </div>
        <div v-else>
            <h1>{{ profile.login }}</h1>
            <h3>{{ profile.name }}</h3>
            <v-avatar :image="profile.avatar_url" size="300"></v-avatar>
            <ul>
                <li>Number of public repos: <strong>{{ profile.public_repos }}</strong></li>
                <li>Number of followers: <strong>{{ profile.followers }}</strong></li>
            </ul>
        </div>
    </div>
</template>

<style>
.outer {
    width:100%;
    display: flex;
    justify-content: center;
  }
</style>
```

### searchusername componentent

```ts
<script setup lang="ts">
import {ref ,defineEmits, computed} from 'vue';

const props = defineProps({
    //username: { type: String, default: ''}
    // 2 way binding
    modelValue: { type: String, default: ''}
})

// const emit = defineEmits(['search'])
const emit = defineEmits(['update:modelValue'])

const usernameInput = ref(props.modelValue);

// 2 way binding comptued username
const username = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue' , value)
})

const search = function(){
    //console.log(`Searching for user ${usernameInput.value}`)
    // emit out the search event
    //emit('search', usernameInput.value)
    username.value = usernameInput.value

}

</script>

<template>
    <div>
        <input class="textbox" type="text" v-model="usernameInput" />
        <button @click="search">Search</button>
    </div>
</template>

<style scoped>
.textbox {
  justify-content: center;
  border: solid 1px black;
}
</style>
```

## Chuck Norris Question

gives the user mutiple statements of the legend Chuck Norris which are true or false and the user should select the false one.
when you select your answer via the thumps down buttons you will receive a message letting you know wheter it's true or false.

![Chuck image](./img/chuck.PNG)

### chuck norris componentent

```ts
<script setup lang="ts">
    import {ref} from 'vue';
    
    const question = ref({
    text: 'Which statement of Chuck Norris is false',
    image: 'https://media.s-bol.com/NQA5B1VrQoL/857x1200.jpg',
    options: [
        {text: 'Chuck Norris’ roundhouse kick is so powerful, it can be seen from outer space by the naked eye.' , correct: true}, 
        {text: 'COVID-19 is desperate to develop a vaccine against Chuck Norris.' , correct: true},
        {text: 'Before he forgot a gift for Chuck Norris, Santa Claus was real.',correct: true},
        {text: 'Chuck Norris is the reason why Waldo is hiding.',correct: true},
        {text: 'Chuck Norris is in the Street Fighter II video game', correct: false},
        ]
    })
    
    const trueresponses = ref([
    'you misclicked right ?',
    'might wanne get checked. ',
    'are you a newborne ?',
    'have you been living under a rock ?'
    ]);
    
    const responsecounter = ref(0);
    const answerStatus = ref(false);
    const response = ref('');

    const CorrectAnswer = function(correct: boolean){
        if(correct == false){
            response.value = 'Chuck Norris was in the Street Fighter II but was removed by Beta Testers because every button caused him to do a roundhouse kick. When asked bout this “glitch,” Chuck Norris replied, “Thats no glitch.”';
        }
        else{
            if(responsecounter.value == trueresponses.value.length){
                responsecounter.value = 0;
            }
            response.value = trueresponses.value[responsecounter.value];
            responsecounter.value++;
        }
    }

</script>

<template>
    <v-row>
        <v-col cols="12" sm="8">

            <v-card color="black">
            <v-card-title>
                Question about Chuck Norris
            </v-card-title>
            <v-card-text>
                {{question.text}}
            </v-card-text>

            <v-sheet class="mt-4 hidden-sm-and-up">
                <v-img :src="question.image"></v-img>
            </v-sheet>

            </v-card>
            
            <v-sheet class="pa-8 bg-grey lighten-1">
                <v-row v-for="(option, i) in question.options" :key="`opt${i}`">
                    <v-col cols="2" class="d-flex align-center text-center">
                        <v-btn icon color="red" @click="CorrectAnswer(option.correct)" variant="plain">
                            <v-icon>mdi-thumb-down</v-icon>
                        </v-btn>
                    </v-col>
                    <v-col cols="10">
                        <p>{{option.text}} </p>
                    </v-col>
                </v-row>
                <v-col cols="10">
                        <p>{{response}} </p>
                </v-col>
            </v-sheet>
        </v-col>

        <v-col cols="12" sm="4" class="hidden-xs">
            <v-img :src="question.image"></v-img>
        </v-col>

    </v-row>

</template>
```

### chuck norris page view

```ts
<script setup lang="ts">
import Question from '@/components/Question.vue'
</script>

<template>
  <question />
</template>
```

## tree list page

shows a map with the all the tree locations on it. the tree are representent with icons, when you click on these icons you get name of the tree.

Under the map you see all the trees listed, clicking on a specific tree redirect you to the indivdual tree page.

![treelist image](./img/treelist.PNG)

### tree list view

```ts
<script setup lang="ts">
    import { useTreeStore } from '@/stores/tree';
    import { useLocationStore } from '@/stores/location'
    import type { Location } from '@/types/location';
    import LeafletMapVue from '@/components/LeafletMap.vue';
    import { onMounted , ref , watch , computed} from 'vue';

    //create store instance
    const treeStore = useTreeStore();
    const locationStore = useLocationStore();

    const refresh = ref(0);

    const locations = ref([
        //{ id: '1', name: 'VIVES Xaverianen', latitude: 51.18721897883223, longitude: 3.2029320966172814 },
        //{ id: '2', name: 'Frituur Bosrand', latitude: 51.187986416742454, longitude: 3.209243333778497 },
        //{ id: '3', name: 'VIVES Station', latitude: 51.1940399495556, longitude: 3.2180740271685564 },
    ] as Location[]);

    const addLocation = function() {
            treeStore.trees.forEach((tree) => {
                locations.value.push({
                    id: tree.id,
                    name: tree.name,
                    latitude: tree.location.latitude,
                    longitude: tree.location.longitude,
                })
            });
            refresh.value++;
            console.log("adding markers or some shit");
        }
    
    watch(
        () => treeStore.trees,
        (tree) => {
            console.log('Locations changed');
            addLocation();
            refresh.value++;
        }
    )    
    
    onMounted(() => {
        treeStore.fetch_trees();
        console.log("getting trees");
        console.log(treeStore.trees);
        locationStore.locate_user();
    })

</script>

<template>
    <div class="map"  v-if="!treeStore.loading">
        <leaflet-map-vue :locations="locations" :refresh="refresh"/>
    </div>
    <v-container class="bg-surface-variant" v-if="!treeStore.loading">
            <h1>click on a tree for more info</h1>
            <v-row>
            <v-col v-for="tree in treeStore.trees" :key="tree.id" cols="12" sm="6">
                <v-sheet class="ma-2 pa-2">
                    <router-link :to="{ path: `tree/${tree.id}`}"><button class="image"><img class="image" :src="tree.image_url"></button></router-link>{{tree.name}}
                </v-sheet>
            </v-col>
            <v-col id="treebox" v-if="treeStore.closest_tree" cols="1" sm="8">
                <v-sheet class="ma-5 pa-5" id="closest">
                    <p>the closest tree of the four is the {{treeStore.closest_tree.name}}</p>
                </v-sheet>
            </v-col>
            </v-row>
    </v-container>
    <div v-else>
        <v-progress-linear color="deep-purple-accent-4" indeterminate rounded height="6"></v-progress-linear>
    </div>
</template>

<style>
.image {
    width: 100px;
    height: 100px;
}

#closest{
    text-align: center;
}

#treebox {
    margin-left: 15%;
}
</style>
```

### leatlet map componentent

```ts
<script setup lang="ts">
    import { ref, onMounted , watch } from 'vue';
    import type {PropType} from 'vue';
    import Leaflet, { icon } from 'leaflet';
    import type { Location } from '@/types/location';
    import {DataMarker} from '@/lib/data_marker';
    import { useLocationStore } from '@/stores/location';

    const locationStore = useLocationStore();

    

    const props = defineProps({
        locations: {type: Array as PropType<Location[]>, default: () => []},
        refresh: { type: Number, default: 0 },
    })

    var treeIcon = Leaflet.icon({
        iconUrl: "https://www.iconpacks.net/icons/2/free-tree-icon-1578-thumb.png",

        iconSize:     [20, 40], // size of the icon
        iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
        popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
    });

    const center = ref([51.186917505979025, 3.2031807018500427] as Leaflet.LatLngTuple)
    const zoom = ref(13)    // Max = 19
    const map = ref({
        container: {} as Leaflet.Map,
        markers: {} as Leaflet.LayerGroup,
    })
    
    const setup_leaflet = function() {
        map.value.container = Leaflet.map("map_container").setView(center.value, zoom.value);
        Leaflet.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
            attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap contributors</a>',
            maxZoom: 19,
            }
        ).addTo(map.value.container);

        populate_markers();
    }

    const populate_markers = function() {
        if(map.value.markers) map.value.container.removeLayer(map.value.markers);
        //First create layer group
        map.value.markers = Leaflet.layerGroup();
        //add markers to map
        props.locations.forEach((loc) => {
            (new DataMarker([loc.latitude,loc.longitude], loc, {icon: treeIcon}))
                .bindPopup(loc.name)
                .addTo(map.value.markers) // add to layer group
                .on('click',(event) => {
                console.log(event)
            });
        });
        map.value.markers.addTo(map.value.container);
    }

    // watch(
    //     () => props.locations,
    //     (locations) => {
    //         console.log('Location changed')
    //         console.log(locations)
    //     },
    //     {deep: true}
    // )
    watch(
        () => props.refresh,
        (refresh) => {
            console.log('Locations changed');
            populate_markers(); 
        }
    )

    onMounted(() => {
        console.log("Setting up the Leaflet map");
        locationStore.locate_user();
        center.value = [locationStore.location.latitude,locationStore.location.longitude];
        setup_leaflet();
        console.log(props.locations);
    })
</script>

<template>
    <div>
        <v-sheet>
            <div id="map_container">

            </div>
        </v-sheet>
    </div>
</template>

<style scoped>

#map_container {
    height: 60vh;
}

</style>
```

### tree list store

```ts
import { defineStore } from "pinia";
import { computed, ref } from 'vue';
import type { Tree } from '@/types/tree';
import { Trees } from '@/apis/dust';
import { useLocationStore } from "./location";
import { distance_points } from "@/helpers/location_helper";

export const useTreeStore = defineStore('tree', () => {

    // State
    const trees = ref([] as Tree[]);
    const loading = ref(false);
    

    // Action
    async function fetch_trees(){
        loading.value = true;
        Trees.all()
        .then((response) =>{
            console.log(response)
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
```

### location store

```ts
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
```

## indivdual tree information

A page where all the sensors are displayed with a trendline of the last 24 hours.
with the function the open a dialog to see more accurate data with a histogram.

![Home image](./img/home.PNG)

### tree page view

```ts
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
```

### singletree store

handles all the single tree and sensor data and saves it.

```ts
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
```

## API's

### Tree api

Tree api contains all the functions to get all the tree data or specific sensor data.

```ts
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
```

### github api

github api enables the website to get information of github users.

```ts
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
```
## about page

About page nothing more