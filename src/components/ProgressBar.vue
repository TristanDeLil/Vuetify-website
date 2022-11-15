<script setup lang="ts">
    import { ref } from 'vue'

    const bar = ref(100);
    const delay = ref(10);

    function progress(){
        while(bar.value > 0){
            bar.value--;
        }
    }

    function reset(){
        bar.value = 100;
    }

</script>

<template>
    <div>
        <div>
            <v-progress-linear :model-value=bar height="10" :buffer-value="delay"  striped color="deep-orange"></v-progress-linear>
            <v-btn class="ma-2" color="red"  @click="progress">start count down</v-btn>
            <v-btn class="ma-2" color="green"  @click="reset">reset count down</v-btn>
        </div>
        <div class="out" height="10">
            <div :width=bar color="red"></div>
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