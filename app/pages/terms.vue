<script setup lang="ts">
import { company } from '~/data/marketing/company'

definePageMeta({ layout: 'marketing' })

usePageSeo({
  title: 'Terms of use | Hemogrid',
  description: 'The terms for using hemogrid.com, the website of Hemogrid, a product of Averthia Limited.',
})
</script>

<template>
  <MarketingLegalPage
    title="Terms of use"
    intro="The rules for using hemogrid.com. Please read them before you use the site."
    updated="2026-12-07"
  >
    <h2>About these terms</h2>
    <p>
      hemogrid.com is run by {{ company.legalName }}, a company registered in Nigeria
      (RC {{ company.rcNumber }}). Hemogrid is a product of {{ company.legalName }}. “We”, “us” and “our”
      mean {{ company.legalName }}.
    </p>
    <p>
      By using this website, you agree to these terms. If you don't agree, please don't use the site. Our
      <NuxtLink to="/privacy">privacy policy</NuxtLink> explains how we handle personal data.
    </p>

    <h2>What Hemogrid is</h2>
    <p>
      Hemogrid is software that connects hospitals with licensed blood banks. Hospital and blood bank staff
      make every decision. We don't hold, sell, price or deliver blood.
    </p>

    <h2>This website isn't for emergencies</h2>
    <p>
      This website tells you about Hemogrid. You can't request blood through it. If a patient needs blood
      now, contact a hospital or blood bank directly.
    </p>

    <h2>Information on this site</h2>
    <p>
      We work to keep this site accurate and up to date, but it's general information about Hemogrid, not
      medical or legal advice. Results from testing are labelled as synthetic test data, which doesn't
      come from real patients. Details of the pilot may change.
    </p>

    <h2>Joining the pilot</h2>
    <p>
      Sending the partner form doesn't create an agreement or guarantee a place in the pilot. We only work
      with licensed organisations, and we check their licences before they join. Organisations that join
      sign a separate agreement that covers their use of the Hemogrid platform.
    </p>

    <h2>Using this website</h2>
    <p>When you use the site, you agree not to:</p>
    <ul>
      <li>give false information in the partner form, or send someone else's details without their permission</li>
      <li>send patient information through the site</li>
      <li>try to break, overload or get unauthorised access to the site or the systems behind it</li>
      <li>collect content from the site with automated tools, other than search engines indexing it</li>
    </ul>

    <h2>Our name and content</h2>
    <p>
      The Hemogrid name and logo, and the text and design of this site, belong to {{ company.legalName }}.
      You're welcome to share links to the site, but please don't copy our content or branding without our
      written permission. The photos on this site are used under licence from their owners.
    </p>

    <h2>Links to other websites</h2>
    <p>
      We're not responsible for the content or privacy practices of other websites we link to.
    </p>

    <h2>Our liability</h2>
    <p>
      We provide this website as it is. As far as the law allows, we aren't liable for any loss that comes
      from using the site or relying on its content. Nothing in these terms limits any liability that
      can't be limited under Nigerian law.
    </p>

    <h2>Changes to these terms</h2>
    <p>
      We may update these terms. The date at the top shows when they last changed. If you use the site
      after a change, you accept the updated terms.
    </p>

    <h2>Governing law</h2>
    <p>
      These terms are governed by the laws of the Federal Republic of Nigeria, and the Nigerian courts can
      settle any dispute about them.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about these terms? Email <a :href="`mailto:${company.email}`">{{ company.email }}</a>.
    </p>
  </MarketingLegalPage>
</template>
