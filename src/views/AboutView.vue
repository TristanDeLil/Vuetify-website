<script setup lang="ts">
  const dust_api = import.meta.env.VITE_DUST_API
</script>

<template>
  <div class="about">
    <p >
      This is the website of Tristan. this is a website that combines some of my previous work in to one big project and add the tree list and map pages to it. 
      <br/>
      I made use of vuetify 3 for the components which you will see a lot of in this porject.
    </p>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
    color: whitesmoke;
  }
}
</style>
