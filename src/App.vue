<template>
    <v-app>
      <v-parallax src="https://cdn.vuetifyjs.com/images/backgrounds/vbanner.jpg">
       
      <v-app-bar app class="bg-blue">
        <!-- Top Navigation 
        <v-navigation-drawer app>
            Sidebar navigation 
        </v-navigation-drawer>
        <v-spacer></v-spacer> -->

        <v-app-bar-title>combined</v-app-bar-title>
        
        <v-spacer></v-spacer>

        <v-btn color="red" to="/">Home</v-btn>
        <v-btn color="red" to="/progressbar">ProgressBar</v-btn>
        <v-btn color="black" to="/chuck">chuck</v-btn>
        <v-btn color="red" to="/github">Github</v-btn>
        <v-btn color="black" to="/funnycaptcha">funny captcha</v-btn>
        <v-btn color="red" to="/todo">ToDo</v-btn>
        <v-btn color="black" to="/treelisting">Tree Listing</v-btn>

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