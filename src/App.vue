<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
import MyTest from './components/MyTest.vue'
import MyTest2 from './components/MyTest2.vue'
import BindClass from './components/BindClass.vue'
import BindStyle from './components/BindStyle.vue'
import Conditional from './components/Conditional.vue'
import Array from './components/Array.vue'
import PiniaApiExample from './components/PiniaApiExample.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <MyTest />
    <MyTest2 />
    <BindClass class="custom-class" />
    <BindStyle />
  </main>

  <section id="grid-3">
    <Conditional />
    <Array />
  </section>

  <section>
    <PiniaApiExample />
  </section>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
