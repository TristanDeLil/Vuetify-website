<script setup lang="ts">
    import {ref} from 'vue';
    
    const question = ref({
    text: 'what is not a know fact of Chuck Norris',
    image: 'https://media.s-bol.com/NQA5B1VrQoL/857x1200.jpg',
    options: [
        {text: 'Chuck Norris’ roundhouse kick is so powerful, it can be seen from outer space by the naked eye.' , correct: true}, 
        {text: 'COVID-19 is desperate to develop a vaccine against Chuck Norris.' , correct: true},
        {text: 'Before he forgot a gift for Chuck Norris, Santa Claus was real.',correct: true},
        {text: 'Chuck Norris is the reason why Waldo is hiding.',correct: true},
        ]
})

</script>

<template>
    <v-row>
        <v-col cols="12" sm="8">

            <v-card color="black">
            <v-card-title>
                Question 1
            </v-card-title>
            <v-card-text>
                {{question.text}}
            </v-card-text>

            <v-sheet class="mt-4 hidden-sm-and-up">
                <v-img :src="question.image"></v-img>
            </v-sheet>

            </v-card>
            
            <v-sheet class="pa-8 bg-black">
                <v-row v-for="(option, i) in question.options" :key="`opt${i}`">
                    <v-col cols="2" class="d-flex align-center text-center">
                        HIT
                    </v-col>
                    <v-col cols="10">
                        <p>{{option.text}} </p>
                    </v-col>
                </v-row>
            </v-sheet>
        </v-col>

        <v-col cols="12" sm="4" class="hidden-xs">
            <v-img :src="question.image"></v-img>
        </v-col>

    </v-row>

</template>