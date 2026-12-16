<template>
  <footer id="footer">
    <div class="container footer-inner">
      <NuxtLink class="footer-brand" to="/">
        <img class="footer-brand-mark" src="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304557/logo.min.png" width="57" height="108" alt="" />
        <span>
          <span class="footer-brand-name">Village of the Monks</span>
          <span class="footer-brand-copy">A local guide to Graiguenamanagh and Tinnahinch: their places, stories and community.</span>
        </span>
      </NuxtLink>

      <section class="footer-section" aria-labelledby="footer-sights">
        <h2 id="footer-sights">Sights</h2>
        <nav class="footer-links" aria-label="Sights">
          <NuxtLink to="/brandonhill">Brandon Hill</NuxtLink>
          <NuxtLink to="/duiskeabbey">Duiske Abbey</NuxtLink>
          <NuxtLink to="/tinnahinchcastle">Tinnahinch Castle</NuxtLink>
          <NuxtLink to="/riverbarrow">River Barrow</NuxtLink>
          <NuxtLink to="/pegwashingtonslane">Peg Washington's Lane</NuxtLink>
        </nav>
      </section>

      <section class="footer-section" aria-labelledby="footer-visit">
        <h2 id="footer-visit"><NuxtLink to="/visit">Visit Graig</NuxtLink></h2>
        <nav class="footer-links" aria-label="Plan your visit">
          <NuxtLink to="/visit/stay">Where to stay</NuxtLink>
          <NuxtLink to="/visit/eat">Where to eat</NuxtLink>
          <NuxtLink to="/visit/drink">Where to drink</NuxtLink>
          <a href="https://visitkilkenny.ie/members/mick-doyles-pub/" target="_blank" rel="noopener noreferrer">Mick Doyle’s Pub</a>
          <a href="https://odriscollsbar.netlify.app/" target="_blank" rel="noopener noreferrer">O’Driscoll’s Bar &amp; Beer Garden</a>
          <NuxtLink to="/visit/do">Things to do</NuxtLink>
          <NuxtLink to="/visit/nearby">Nearby</NuxtLink>
        </nav>
      </section>

      <section class="footer-section" aria-labelledby="footer-community">
        <h2 id="footer-community">Stories &amp; community</h2>
        <nav class="footer-links" aria-label="Stories and community">
          <NuxtLink to="/stories">Stories &amp; Poems</NuxtLink>
          <NuxtLink to="/ask-graig">Get in touch</NuxtLink>
          <a href="https://www.facebook.com/Graignamanagh-Regatta-402147136571713/?fref=ts" target="_blank" rel="noopener noreferrer">River Regatta</a>
          <a href="https://www.facebook.com/graiguenamanagh.tidytowns?fref=ts" target="_blank" rel="noopener noreferrer">Tidy Towns</a>
          <a href="https://www.facebook.com/Graiguenamanagh-GAA-Club-500349973410896" target="_blank" rel="noopener noreferrer">G.A.A. Club</a>
          <a href="https://www.facebook.com/profile.php?id=100007286447440&amp;fref=ts" target="_blank" rel="noopener noreferrer">Angling Club</a>
          <a href="https://www.facebook.com/brandonhillcross" target="_blank" rel="noopener noreferrer">Brandon Hill Cross Committee</a>
          <a href="https://www.facebook.com/Highview-Athletic-FC-205142806201352/" target="_blank" rel="noopener noreferrer">Highview Athletic F.C.</a>
          <a href="https://lennonbusservices.ie/" target="_blank" rel="noopener noreferrer">Lennon Bus Services</a>
        </nav>
      </section>
    </div>

    <div id="copyright">
      <div class="container copyright-inner">
        <span>© {{ new Date().getFullYear() }} Village of the Monks</span>
        <span>
          Built by 
          <a href="https://scottyzen.com" target="_blank" rel="noopener noreferrer">Scott Kennedy</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<style lang="postcss">
#footer {
  background: url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304560/brush-strokes-dark.png') no-repeat,
    url('https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304562/pattern-dark-bg.png');
  background-size: 100% auto, 50%;
  color: #fff;
}

.footer-inner {
  display: grid;
  gap: 2.75rem 2rem;
  padding-bottom: 4rem;
  padding-top: 11rem;
}

.footer-brand {
  align-items: flex-start;
  color: #fff;
  display: flex;
  max-width: 22rem;
  text-decoration: none;
}

.footer-brand-mark {
  flex: none;
  height: 4rem;
  margin-right: 0.8rem;
  width: auto;
}

.footer-brand-name {
  display: block;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.1;
}

.footer-brand-copy {
  color: #aab3bd;
  display: block;
  font-size: 0.82rem;
  line-height: 1.5;
  margin-top: 0.45rem;
}

.footer-section h2 {
  color: #fff;
  font-family: "festivo";
  font-size: 1rem;
  line-height: 1.15;
  margin: 0 0 0.8rem;
}

.footer-section h2 a {
  color: inherit;
  text-decoration: none;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.footer-links a {
  color: #aab3bd;
  font-size: 0.85rem;
  line-height: 1.35;
  text-decoration: none;
}

.footer-links a:hover {
  color: #facc15;
}

.footer-links a:focus-visible,
.footer-brand:focus-visible,
.footer-section h2 a:focus-visible,
.copyright-inner a:focus-visible {
  outline: 2px solid #facc15;
  outline-offset: 3px;
}

#copyright {
  background: #161e22;
}

.copyright-inner {
  color: #7f8b96;
  display: flex;
  flex-wrap: wrap;
  font-size: 0.75rem;
  gap: 0.4rem;
  justify-content: space-between;
  padding-bottom: 1rem;
  padding-top: 1rem;
}

.copyright-inner a {
  color: #facc15;
  text-decoration: none;
}

@media (min-width: 640px) {
  .footer-inner {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .footer-inner {
    gap: 3rem;
    grid-template-columns: minmax(15rem, 1.6fr) repeat(3, minmax(0, 1fr));
  }
}
</style>
