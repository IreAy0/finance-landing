<template>
  <div
    class="w-full h-[850px] mb-40 bg-[#1F2334] overflow-hidden px-5 sm:px-10 xl:px-0 flex items-center justify-center">
    <div class="container flex flex-col justify-center items-center py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 w-full items-center">
        <div class="flex flex-col gap-12">
          <div class="mt-10 lg:mt-0">
            <h1 class="text-white font-extrabold text-4xl lg:text-6xl leading-20 lg:leading-30">
              Financial Security
            </h1>

            <h1 class="text-white font-bold text-4xl lg:text-6xl flex">
              Made
              <span class="ml-2 relative inline-block">
                <span id="text-element" class="text-mint">
                  Easier
                </span>
                <span id="underline" />
              </span>
            </h1>
          </div>

          <p class="max-w-2xl text-lg text-white font-bold leading-9">
            Staco is the dedicated platform for human management that helps
            grow your startup business quickly.
          </p>

          <div class="flex gap-6 items-center">
            <UButton class="group rounded-full bg-[#44C486] lg:hover:bg-mint text-white font-semibold
              overflow-hidden h-15 cursor-pointer
              transition-all duration-300 ease-in-out">
              <div class="flex flex-col items-center gap-5
                  px-4 lg:px-8 py-4 font-bold">
                <span
                  class="block pt-3.5 lg:pt-0 transition-transform duration-300 lg:group-hover:-translate-y-2 lg:translate-y-0">
                  Get Started For Free
                </span>
              </div>
            </UButton>
            <div class="flex gap-3 items-center cursor-pointer group">
              <p class="text-white font-semibold group-hover:text-[#44C486] transition-all duration-500 ease-in-out">
                Let's talk
              </p>
              <div class="h-7 w-7 bg-[#383B4A] group-hover:bg-[#44C486] rounded-full flex
                justify-center items-center group-hover:-rotate-45 transition-all duration-500 ease-in-out">
                <Icon name="heroicons:chevron-right-20-solid" class="text-lg text-white" />
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-start md:justify-end items-center w-full h-full">
          <div class="relative" style="width: 480px; max-width: 100%;">
            <!-- Hero Video -->
            <video ref="heroVideo" class="w-[480px] h-[350px] max-w-full rounded-3xl object-cover z-10 relative"
              autoplay loop muted>
              <source src="../assets/video/hero.mp4" type="video/mp4">
            </video>
            <Curl
              class="hidden md:block absolute -top-30 lg:-top-64 -left-20 lg:-left-18 text-[250px] lg:text-[300px] text-transparent z-11" />

            <CurlBottom class="hidden md:block absolute -bottom-65 lg:-bottom-85 -left-20 lg:-left-38
              text-[350px] lg:text-[500px] text-transparent z-0" />

            <button class="flex justify-center items-center bg-white h-12 w-12 rounded-full
              absolute bottom-4 right-4 cursor-pointer z-20" @click="toggleVideo">
              <Icon v-if="isPlaying" name="material-symbols:pause-rounded" class="text-xl text-[#44C486]" />
              <Icon v-else name="mynaui:play-solid" class="text-xl text-[#44C486]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Curl from '../assets/icons/curl.svg'
import CurlBottom from '../assets/icons/curl-2.svg'
import gsap from 'gsap'
import { onMounted } from 'vue'
import { ref } from 'vue'

const heroVideo = ref<HTMLVideoElement | null>(null)
const isPlaying = ref(true)

const toggleVideo = () => {
  if (heroVideo.value) {
    if (heroVideo.value.paused) {
      heroVideo.value.play()
      isPlaying.value = true
    } else {
      heroVideo.value.pause()
      isPlaying.value = false
    }
  }
}

const el = ref(null)

onMounted(() => {
  const words = ['Easier', 'Unbeatable', 'Accountable']
  const textEl: HTMLElement | null = document.querySelector('#text-element')
  const line = document.querySelector('#underline')

  let index = 0

  function startInfiniteLoop() {
    if (!textEl || !line) return
    const tl = gsap.timeline({
      onComplete: () => {
        index = (index + 1) % words.length
        textEl.textContent = words[index] ?? ''
        startInfiniteLoop()
      }
    })

    tl.to(line, {
      scaleX: 1,
      duration: 1.4,
      ease: 'power2.inOut'
    })
      .to(line, {
        opacity: 0,
        duration: 0.5,
        delay: 1.2
      })
      .set(line, {
        scaleX: 0,
        opacity: 1
      })
  }
  startInfiniteLoop()
})
</script>

<style scoped></style>
