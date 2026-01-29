import { onMounted, ref } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Register the plugin only once
gsap.registerPlugin(ScrollTrigger);

export function useScrollUpAnimation(options = {}) {
  const el = ref(null);

  onMounted(() => {
    if (el.value) {
      gsap.from(el.value, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el.value,
          start: "top 80%",
          toggleActions: "play none none reverse",
          ...options.scrollTrigger,
        },
        ...options.gsap,
      });
    }
  });

  return { el };
}
