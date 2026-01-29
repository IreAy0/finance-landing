<template>
  <section ref="el" class="w-full py-20 overflow-hidden flex items-center justify-center min-h-[60vh]">
    <div class="container mx-auto px-5 sm:px-10 xl:px-0 flex items-center justify-center">
      <div
        class=" bg-[#004D42] rounded-4xl relative grid grid-cols-1 md:grid-cols-2 justify-center lg:justify-left w-full">
        <div class="px-5 py-10 lg:px-10 lg:py-20 flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
          <h2
            class="text-4xl lg:text-5xl leading-14 lg:leading-16 text-center lg:text-left font-extrabold text-white ">
            We are building financial foundations
          </h2>
          <UButton
            class="group rounded-full bg-mint hover:bg-[#44C486] text-white font-semibold mx-auto lg:mx-0 cursor-pointer mt-10 px-10 py-5 transition-all duration-300 ease-in-out flex items-center gap-3">
            <p class="font-extrabold text-black group-hover:text-white transition-all duration-300 ease-in-out">
              Let's Talk
            </p>
            <Icon name="lucide:arrow-right"
              class="text-xl font-bold text-black group-hover:text-white group-hover:-rotate-30 transition-all duration-300 ease-in-out" />
          </UButton>
        </div>
        <div class="image-container flex items-end justify-center mt-auto">
          <FinancialFoundationsIcon class="arrows-img" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import FinancialFoundationsIcon from './icons/FinancialFoundationsIcon.vue'
import { useScrollUpAnimation } from '../composables/useScrollUpAnimation'

const { el } = useScrollUpAnimation()

</script>

<style scoped>
.image-container {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.arrows-img {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
}
</style>
