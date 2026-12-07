<script setup lang="ts">
import { company } from '~/data/marketing/company'

definePageMeta({ layout: 'marketing' })

usePageSeo({
  title: 'Hemogrid: blood coordination for hospitals and blood banks',
  description:
    'Hemogrid is software that connects hospitals with licensed blood banks. Send one request, see which banks can fill it, and reserve units once the bank confirms.',
})

// Tells search engines who runs the site, for the name and logo shown in results.
// Add `sameAs` with the social profile links once the accounts exist.
const { siteUrl } = useRuntimeConfig().public
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          'name': 'Hemogrid',
          'legalName': company.legalName,
          'url': `${siteUrl}/`,
          'logo': `${siteUrl}/hemogrid-brand-kit/app-icons/app-icon-512.png`,
          'description': 'Software that connects hospitals with licensed blood banks.',
        },
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          'name': 'Hemogrid',
          'url': `${siteUrl}/`,
          'publisher': { '@id': `${siteUrl}/#organization` },
        },
      ],
    }),
  }],
})
</script>

<template>
  <div>
    <MarketingHomeHero />
    <MarketingHomeAudiences />
    <MarketingHomeProblem />
    <MarketingHomeHowItWorks />
    <MarketingHomeAudienceCards />
    <MarketingHomeBuiltForLagos />
    <MarketingHomeFaq />
    <MarketingHomeFinalCta />
  </div>
</template>
