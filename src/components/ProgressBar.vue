<script lang="ts">
export default {
  data () {
    return {
      value: 100,
      bufferValue: 1,
      interval: 0,
    }
  },

  watch: {
      value (val) {
        if (val <= 0) return

        this.value = 100
        //this.bufferValue = 10
        
      },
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
            <v-progress-linear v-model="value" height="10" :buffer-value="bufferValue"  striped color="deep-orange"></v-progress-linear>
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