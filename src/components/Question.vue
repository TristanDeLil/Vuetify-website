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