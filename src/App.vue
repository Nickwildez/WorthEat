<script setup>
import NavBar from "./components/NavBar.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import MenuSection from "./components/MenuSection.vue";
import GallerySection from "./components/GallerySection.vue";
import OrderPlatformsSection from "./components/OrderPlatformsSection.vue";
import ContactSection from "./components/ContactSection.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { useScrollToSection } from "./composables/useScrollToSection";

const { scrollToSection } = useScrollToSection();

const handleOrderItem = () => {
  const orderForm = document.querySelector("#order-form");

  if (orderForm) {
    orderForm.scrollIntoView({
      behavior: "smooth",
      block: window.matchMedia("(max-width: 768px)").matches ? "center" : "start",
    });
    return;
  }

  scrollToSection("#contact");
};
</script>

<template>
  <div>
    <NavBar />
    <main>
      <HeroSection />
      <AboutSection />
      <MenuSection @order-item="handleOrderItem" />
      <GallerySection />
      <OrderPlatformsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
