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