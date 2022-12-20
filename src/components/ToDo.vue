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