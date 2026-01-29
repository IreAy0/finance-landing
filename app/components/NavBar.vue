<script setup lang="ts">
import { ref } from "vue"

const mobileOpen = ref(false)

/* Active pill highlight */
const active = ref("Home")

// Dropdown open states
const homeOpen = ref(false)
const pagesOpen = ref(false)
const langOpen = ref(false)

/* Language */
const languages = ["EN", "FR", "ES"]
const currentLang = ref("EN")
</script>

<template>
  <header class="w-full flex justify-center pt-6 z-50  absolute  ">
    <!-- FULL NAVBAR PILL -->
    <nav class="staco-nav bg-transparent backdrop-blur">

      <!-- LEFT: Logo -->
      <div class="flex items-center gap-2 pl-4">
        <AppLogo class="" />
       
      </div>

      <!-- CENTER: Navigation -->
      <div class="hidden md:flex items-center gap-2">



        <!-- Static Navigation Links -->
        <NuxtLink class="nav-link active" to="/">Home</NuxtLink>
        <NuxtLink class="nav-link" to="/pricing">Pricing</NuxtLink>
        <NuxtLink class="nav-link" to="/blog">Blog</NuxtLink>
        <NuxtLink class="nav-link" to="/contact">Contact Us</NuxtLink>



      </div>

      <!-- RIGHT: Controls -->
      <div class="hidden md:flex items-center gap-5 pr-4">


        <!-- Language (static, no dropdown) -->
        <span class="lang-pill">
          <UIcon name="i-heroicons-globe-alt" class="w-4 h-4" />
          {{ currentLang }}
        </span>

        <!-- Sign In -->
        <NuxtLink to="/login" class="text-white/70 hover:text-white transition text-sm">
          Sign in
        </NuxtLink>

        <!-- Start Free Button -->
        <UButton class="start-free-btn">
          Start Free
        </UButton>
      </div>

      <!-- MOBILE Hamburger -->
      <div class="flex lg:hidden pr-4">
        <UButton icon="i-heroicons-bars-3" variant="ghost" color="gray" @click="mobileOpen = !mobileOpen"
          aria-label="Open mobile menu" />
      </div>
    </nav>

    <!-- MOBILE MENU (hidden on lg and up) -->
    <USlideover v-if="mobileOpen" v-model="mobileOpen" class="lg:hidden">
      <div class="p-6 flex flex-col gap-4">
        <button class="self-end mb-4" @click="mobileOpen = false" aria-label="Close mobile menu">
          <UIcon name="i-heroicons-x-mark" class="w-7 h-7 text-gray-500 hover:text-gray-800" />
        </button>
        <NuxtLink to="/" class="dropdown-link" @click="mobileOpen = false">Home</NuxtLink>
        <NuxtLink to="/pricing" class="dropdown-link" @click="mobileOpen = false">Pricing</NuxtLink>
        <NuxtLink to="/blog" class="dropdown-link" @click="mobileOpen = false">Blog</NuxtLink>
        <NuxtLink to="/contact" class="dropdown-link" @click="mobileOpen = false">Contact</NuxtLink>
      </div>
    </USlideover>
  </header>
</template>

<style>
/* FULL STACO NAVBAR PILL */
.staco-nav {
  width: min(1180px, 92%);
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);

  border: 1px solid rgba(255, 255, 255, 0.08);


}

/* Logo */
.logo-circle {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: radial-gradient(circle, #4ade80, #22c55e);
}

/* NAV LINKS */
.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;

  padding: 10px 20px;
  border-radius: 999px;

  font-size: 14px;
  font-weight: 500;

  color: rgba(255, 255, 255, 0.75);
  transition: all 0.25s ease;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: white;
}

/* ACTIVE */
.nav-link.active {
  background: linear-gradient(to bottom,
      rgba(255, 255, 255, 0.92),
      rgba(220, 220, 220, 0.75));

  color: rgba(20, 20, 20, 0.85);

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55),
    inset 0 1px 3px rgba(255, 255, 255, 0.85);
}

.lang-pill {
  display: flex;
  align-items: center;
  gap: 6px;

  padding: 9px 16px;
  border-radius: 999px;

  background: rgba(255, 255, 255, 0.06);
  color: white;

  font-size: 13px;
}

.lang-pill:hover {
  background: rgba(255, 255, 255, 0.12);
}

.start-free-btn {
  background: #86efac !important;
  color: #052e16 !important;
  font-weight: 600;
  border-radius: 999px !important;
  padding: 10px 22px !important;
}

.dropdown-panel {
  background: rgba(20, 22, 30, 0.96);
  border-radius: 16px;
  padding: 10px;
  min-width: 210px;

  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65);
}

.dropdown-link {
  display: block;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.dropdown-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: white;
}

.mega-panel {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;

  padding: 22px;
  min-width: 460px;

  background: rgba(20, 22, 30, 0.96);
  border-radius: 20px;

  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.75);
}

.mega-title {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 10px;
}

.mega-link {
  display: block;
  padding: 7px 0;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.mega-link:hover {
  color: white;
}
</style>
