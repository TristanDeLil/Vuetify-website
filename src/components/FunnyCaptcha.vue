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
