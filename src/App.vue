<template>
    <v-app>
      <v-parallax src="https://coolbackgrounds.io/images/backgrounds/black/black-triangle-b9cb7263.jpg">
      <!--<v-parallax src="data:image/jpeg;base64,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">-->

      <v-app-bar app class="bg-black">
        <v-app-bar-title>combined</v-app-bar-title>
        
        <v-spacer></v-spacer>

        <v-btn color="white" to="/">Home</v-btn>
        <v-btn color="white" to="/progressbar">ProgressBar</v-btn>
        <v-btn color="white" to="/chuck">chuck</v-btn>
        <v-btn color="white" to="/github">Github</v-btn>
        <v-btn color="white" to="/funnycaptcha">funny captcha</v-btn>
        <v-btn color="white" to="/todo">ToDo</v-btn>
        <v-btn color="white" to="/treelisting">Tree Listing</v-btn>

        <v-spacer></v-spacer>

      </v-app-bar>

      <!-- Sizes your content based upon application components -->
      <v-main>

        <!-- Provides the application the proper gutter -->
        <v-container fluid>

          <!-- If using vue-router -->
          <router-view></router-view>
        </v-container>
      </v-main>

      <v-footer app color="black">
        
        <div class="text-center">
          <v-btn color="orange-darken-3" @click="snackbar = true">best button</v-btn>

          <v-snackbar v-model="snackbar" :timeout="timeout"> {{ text }}
          <!-- <template v-slot:actions>
            <v-btn color="blue" variant="text" @click="snackbar = false"> Close</v-btn>
          </template> -->
          </v-snackbar>

        </div>
        <v-spacer></v-spacer>
        <div>
            <v-btn color="black" to="/about">About</v-btn>
        </div>
      </v-footer>
    </v-parallax>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'App',
  data () {
    return {
      snackbar: false,
      text: 'this is made by tristan.',
      timeout: 2000,
    }
  },
})
</script>