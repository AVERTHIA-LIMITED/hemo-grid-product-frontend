<script setup lang="ts">
// Tags every marketing page shares: its canonical address and the link preview image.
const route = useRoute()
const { siteUrl } = useRuntimeConfig().public
const pageUrl = computed(() => new URL(route.path, siteUrl).href)

useHead({ link: [{ rel: 'canonical', href: pageUrl }] })
useSeoMeta({
  ogSiteName: 'Hemogrid',
  ogType: 'website',
  ogUrl: pageUrl,
  ogImage: `${siteUrl}/og-image.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Hemogrid: find blood for your patient in minutes, not phone calls.',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only rounded-md bg-surface-raised px-4 py-2 text-body-sm font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
    >
      Skip to content
    </a>

    <MarketingHeader />

    <main id="main" class="flex-1">
      <slot />
    </main>

    <MarketingFooter />
  </div>
</template>
