<script setup lang="ts">
import { company } from '~/data/marketing/company'

definePageMeta({ layout: 'marketing' })

usePageSeo({
  title: 'Privacy policy | Hemogrid',
  description:
    'How Averthia Limited, the company behind Hemogrid, collects, uses and protects personal data on hemogrid.com.',
})

const mailto = `mailto:${company.email}`
</script>

<template>
  <MarketingLegalPage
    title="Privacy policy"
    intro="What personal data we collect on this website, why we collect it, and the choices you have."
    updated="2026-12-07"
  >
    <h2>Who we are</h2>
    <p>
      Hemogrid is a product of {{ company.legalName }}, a company registered in Nigeria
      (RC {{ company.rcNumber }}). {{ company.legalName }} is the data controller for the personal data in
      this policy.
    </p>
    <ul>
      <li>Address: {{ company.address }}</li>
      <li>Email: <a :href="mailto">{{ company.email }}</a></li>
    </ul>
    <p>
      This policy covers hemogrid.com and its partner form. When your organisation uses the Hemogrid
      platform, the agreement and data processing agreement we sign with your organisation also apply.
    </p>

    <h2>What we collect</h2>
    <p>When you send the partner form, we collect:</p>
    <ul>
      <li>your organisation's name and type</li>
      <li>your name and role</li>
      <li>your work email and phone number</li>
      <li>your city and state</li>
      <li>anything you write in the message</li>
    </ul>
    <p>We also record when you sent the form and agreed to this policy.</p>
    <p>
      Please don't include patient details in the form. If you do, we'll delete them.
    </p>
    <p>
      When you visit the site, our hosting provider handles technical information, such as your IP
      address and browser type, to deliver pages and protect the site from abuse.
    </p>

    <h2>Cookies</h2>
    <p>
      We don't use cookies, analytics or any other tracking tools on this website. If that changes, we'll
      update this policy and ask for your consent first.
    </p>

    <h2>Why we use it</h2>
    <p>We use the details you send to:</p>
    <ul>
      <li>reply to your request and talk with you about the Lagos pilot</li>
      <li>plan your organisation's onboarding, if it joins</li>
      <li>keep a record of your request and your consent</li>
    </ul>
    <p>We don't sell your details, and we don't use them for advertising.</p>

    <h2>Our lawful basis</h2>
    <p>
      We use the details you send in the partner form because you consent to it, under section 25(1)(a)
      of the Nigeria Data Protection Act 2023. You give consent by ticking the box on the form, and you
      can withdraw it at any time.
    </p>
    <p>
      We use technical information from site visits for our legitimate interest in running a secure,
      working website, under section 25(1)(b)(v) of the Act.
    </p>

    <h2>Who can see it</h2>
    <ul>
      <li>Members of our team who handle partner requests.</li>
      <li>
        Service providers who process it for us, only on our instructions:
        <ul>
          <li>Vercel, which hosts the website</li>
          <li>Neon, which hosts our database</li>
          <li>Resend, which emails us when someone sends the form</li>
          <li>our email provider, which hosts the inbox those emails arrive in</li>
        </ul>
      </li>
      <li>Authorities, if the law requires us to share it.</li>
    </ul>

    <h2>Data stored outside Nigeria</h2>
    <p>
      Vercel, Neon and Resend are based in the United States, so your details may be stored or processed
      outside Nigeria. We only transfer personal data abroad on a basis the Act allows, under the data
      processing agreements we have with each provider.
    </p>

    <h2>How long we keep it</h2>
    <ul>
      <li>If your organisation joins the pilot, we keep your details for as long as we work together.</li>
      <li>If it doesn't, we delete them within 12 months of our last contact with you.</li>
      <li>If you withdraw your consent or ask us to delete your details, we delete them sooner.</li>
    </ul>
    <p>Our hosting provider keeps technical information from site visits only for as long as it needs it.</p>

    <h2>How we protect it</h2>
    <p>
      Your details travel over an encrypted connection, and only the team members who handle partner
      requests can see them. If a breach is likely to put your rights at risk, we'll report it to the
      Nigeria Data Protection Commission within 72 hours, and tell you directly if the risk to you is high.
    </p>

    <h2>Your rights</h2>
    <p>Under the Nigeria Data Protection Act 2023, you can:</p>
    <ul>
      <li>ask whether we hold personal data about you, and get a copy in a common electronic format</li>
      <li>ask us to correct details that are wrong, out of date or incomplete</li>
      <li>ask us to delete your details</li>
      <li>ask us to limit how we use them</li>
      <li>object to how we use them</li>
      <li>withdraw your consent at any time, without affecting anything we did before</li>
    </ul>
    <p>
      To use any of these rights, email <a :href="mailto">{{ company.email }}</a>. We'll respond without
      undue delay, and we may ask you to confirm who you are first.
    </p>
    <p>We don't make automated decisions about you, and we don't profile you.</p>

    <h2>Complaints</h2>
    <p>
      If you're unhappy with how we've handled your data, please contact us first so we can put it right.
      You also have the right to complain to the Nigeria Data Protection Commission at
      <a href="https://ndpc.gov.ng">ndpc.gov.ng</a>.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      If we change this policy, we'll update this page and the date at the top. If a change affects how we
      use details you've already sent us, we'll tell you by email first.
    </p>
  </MarketingLegalPage>
</template>
