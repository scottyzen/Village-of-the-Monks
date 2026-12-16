<template>
  <footer id="footer" class="text-white">
    <div class="container grid gap-x-8 gap-y-11 pb-16 pt-44 sm:grid-cols-2 lg:gap-12 lg:grid-cols-[minmax(15rem,1.6fr)_repeat(3,minmax(0,1fr))]">
      <NuxtLink class="flex max-w-[22rem] items-start text-white no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow focus-visible:outline-offset-[3px]" to="/">
        <img class="mr-[0.8rem] h-16 w-auto flex-none" src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304557/logo.min.png" width="57" height="108" alt="" />
        <span>
          <span class="block text-base font-semibold leading-[1.1]">Village of the Monks</span>
          <span class="mt-[0.45rem] block text-[0.82rem] leading-[1.5] text-footer-link">A local guide to Graiguenamanagh and Tinnahinch: their places, stories and community.</span>
        </span>
      </NuxtLink>

      <section aria-labelledby="footer-sights">
        <h2 id="footer-sights" class="mb-[0.8rem] text-base font-secondary leading-[1.15] text-white">Sights</h2>
        <nav class="flex flex-col gap-[0.4rem]" aria-label="Sights">
          <NuxtLink class="footer-link" to="/brandonhill">Brandon Hill</NuxtLink>
          <NuxtLink class="footer-link" to="/duiskeabbey">Duiske Abbey</NuxtLink>
          <NuxtLink class="footer-link" to="/tinnahinchcastle">Tinnahinch Castle</NuxtLink>
          <NuxtLink class="footer-link" to="/riverbarrow">River Barrow</NuxtLink>
          <NuxtLink class="footer-link" to="/pegwashingtonslane">Peg Washington's Lane</NuxtLink>
        </nav>
      </section>

      <section aria-labelledby="footer-visit">
        <h2 id="footer-visit" class="mb-[0.8rem] text-base font-secondary leading-[1.15] text-white"><NuxtLink class="text-white no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow focus-visible:outline-offset-[3px]" to="/visit">Visit Graig</NuxtLink></h2>
        <nav class="flex flex-col gap-[0.4rem]" aria-label="Plan your visit">
          <NuxtLink class="footer-link" to="/visit/stay">Where to stay</NuxtLink>
          <NuxtLink class="footer-link" to="/visit/eat">Where to eat</NuxtLink>
          <NuxtLink class="footer-link" to="/visit/drink">Where to drink</NuxtLink>
          <NuxtLink class="footer-link" to="/visit/do">Things to do</NuxtLink>
          <NuxtLink class="footer-link" to="/visit/nearby">Nearby</NuxtLink>
        </nav>
      </section>

      <section aria-labelledby="footer-community">
        <h2 id="footer-community" class="mb-[0.8rem] text-base font-secondary leading-[1.15] text-white">Stories &amp; community</h2>
        <nav class="flex flex-col gap-[0.4rem]" aria-label="Stories and community">
          <NuxtLink class="footer-link" to="/stories">Stories &amp; Poems</NuxtLink>
          <NuxtLink class="footer-link" to="/ask-graig">Get in touch</NuxtLink>
          <a class="footer-link" href="https://www.facebook.com/graiguenamanagh.tidytowns?fref=ts" target="_blank" rel="noopener noreferrer">Tidy Towns</a>
          <a class="footer-link" href="https://www.facebook.com/Graiguenamanagh-GAA-Club-500349973410896" target="_blank" rel="noopener noreferrer">G.A.A. Club</a>
          <a class="footer-link" href="https://www.facebook.com/profile.php?id=100007286447440&amp;fref=ts" target="_blank" rel="noopener noreferrer">Angling Club</a>
          <a class="footer-link" href="https://www.facebook.com/brandonhillcross" target="_blank" rel="noopener noreferrer">Brandon Hill Cross Committee</a>
          <a class="footer-link" href="https://www.facebook.com/Highview-Athletic-FC-205142806201352/" target="_blank" rel="noopener noreferrer">Highview Athletic F.C.</a>
          <a class="footer-link" href="https://lennonbusservices.ie/" target="_blank" rel="noopener noreferrer">Lennon Bus Services</a>
        </nav>
      </section>
    </div>

    <div id="copyright" class="bg-footer">
      <div class="container flex flex-wrap justify-between gap-[0.4rem] py-4 text-xs text-footer-muted">
        <span>© {{ new Date().getFullYear() }} Village of the Monks</span>
        <span>
          Built by 
          <a class="text-brand-yellow no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-yellow focus-visible:outline-offset-[3px]" href="https://scottyzen.com" target="_blank" rel="noopener noreferrer">Scott Kennedy</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<style>
#footer {
  background: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304560/brush-strokes-dark.png') no-repeat,
    url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/pattern-dark-bg.png');
  background-size: 100% auto, 50%;
}
</style>
