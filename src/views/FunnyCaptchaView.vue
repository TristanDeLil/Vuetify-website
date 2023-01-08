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