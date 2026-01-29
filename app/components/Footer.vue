<template>
  <div class="relative pb-20 bg-[#ECF1F1]">
    <footer class="bg-[#ECF1F1] w-full  relative z-10 px-5 sm:px-10 xl:px-0">
      <div class="max-w-350 mx-auto bg-[#1F2334] rounded-2xl mb-50 ">
        <div class="flex flex-col md:flex-row gap-8 p-[5vw]">
          <!-- Left Column: Logo, Description, Socials -->
          <div class="w-full md:w-1/3 flex flex-col">
            <AppLogo class="mb-4" />
            <p class="text-[#B4B5BA] mt-6 font-semibold leading-6 max-w-xs">
              Staco is the dedicated platform for performance management that helps to grow your startup quickly
            </p>
            <div class="flex gap-3 mt-10">
              <div v-for="social in socials" :key="social"
                class="w-10 h-10 flex justify-center items-center rounded-full cursor-pointer border border-[#434654]">
                <Icon :name="social" class="text-white text-lg" />
              </div>
            </div>
          </div>
          <!-- Right Columns: Footer Navs -->
          <div class="w-full md:w-2/3 flex flex-wrap gap-8">
            <div v-for="item in footerNavs" :key="item.title" class="max-w-xs flex-1 ">
              <h3 class="uppercase font-extrabold text-white mb-4">
                {{ item.title }}
              </h3>
              <p v-for="child in item.children" :key="child.title"
                class="text-[#B4B5BA] text-[15px] font-semibold py-2.5">
                {{ child.title }}
              </p>
            </div>
          </div>
        </div>

        <div
          class="flex flex-col-reverse md:flex-row justify-center md:justify-between items-center gap-4 py-6 px-[5vw] text-white border-t border-[#333747]">
          <p class="text-[#B4B5BA] text-[15px] font-semibold">
            2023 Staco. All rights reserved.
          </p>
          <div class="flex gap-4 text-[#B4B5BA] text-[15px] font-semibold">
            <nuxt-link to="#" class="hover:text-white cursor-pointer">
              Terms and conditions
            </nuxt-link>
            <nuxt-link to="#" class="hover:text-white cursor-pointer">
              Cookies
            </nuxt-link>
            <nuxt-link to="#" class="hover:text-white cursor-pointer">
              Privacy policy
            </nuxt-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const socials = ref(['line-md:facebook', 'ri:twitter-x-line', 'flowbite:linkedin-solid', 'ri:instagram-line', 'ri:youtube-fill'])

const footerNavs = [
  {
    title: 'Products 🔥',
    children: [
      { title: 'HR Management' },
      { title: 'Invoice System' },
      { title: 'Email Marketing' },
      { title: 'Web Services' },
      { title: 'Digital Marketing' }
    ]
  },
  {
    title: 'Why choose 🌟',
    children: [
      { title: 'Customers' },
      { title: 'Why Staco?' },
      { title: 'Book a demo' }
    ]
  },
  {
    title: 'Resources ❇️',
    children: [
      { title: 'Latest blog' },
      { title: 'Supports' },
      { title: 'Knowledgebase' },
      { title: 'FAQs' }
    ]
  },
  {
    title: 'Company 💎',
    children: [
      { title: 'About' },
      { title: 'What we do' },
      { title: 'Contact us' },
      { title: 'Careers' }
    ]
  }
]
</script>
