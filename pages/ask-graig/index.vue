<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
      imageAlt="Graiguenamanagh beside the River Barrow"
    />
    <main class="container">
      <div class="mx-auto max-w-xl">
        <h1 class="title">
          <small>Community</small>
          Ask Graig
        </h1>
        <p class="mt-5 text-lg leading-relaxed">
          Wondering about an old building or a name you’ve heard all your life?
          Ask a question about Graig or Tinnahinch, share a memory, or tell us
          about an old photo. You don’t need an account.
        </p>

        <form
          id="ask-graig-form"
          class="ask-graig-form mt-10 space-y-6"
          aria-label="Ask Graig"
          name="ask-graig"
          method="POST"
          action="/ask-graig/thanks/"
          data-netlify="true"
          netlify-honeypot="bot-field"
        >
          <input type="hidden" name="form-name" value="ask-graig" />
          <div hidden>
            <label>Leave this blank <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
          </div>
          <div>
            <label for="ask-topic" class="block mb-2 text-lg font-semibold">What’s on your mind?</label>
            <p id="ask-topic-note" class="mb-2 text-sm text-gray-600">Choose the closest fit — it helps us understand your message.</p>
            <select id="ask-topic" v-model="topic" name="topic" class="ask-control ask-select" aria-describedby="ask-topic-note" required>
              <option value="">Choose one</option>
              <option value="question">Ask a question</option>
              <option value="memory">Share a memory</option>
              <option value="photo-lead">Tell us about an old photo</option>
              <option value="business-listing">Add or update a business listing</option>
            </select>
          </div>
          <div>
            <label for="ask-message" class="block mb-2 text-lg font-semibold">Your message</label>
            <textarea
              id="ask-message"
              name="message"
              rows="4"
              maxlength="2000"
              class="ask-control ask-message"
              aria-describedby="ask-message-note"
              required
            ></textarea>
            <p id="ask-message-note" class="mt-2 text-sm text-gray-600">
              <template v-if="topic === 'business-listing'">
                Include the business name, where it is and a public website or social link if you have one.
                If it’s already listed, tell us what needs updating.
              </template>
              <template v-else>
                For a photo, tell us what it shows and roughly when it was taken.
              </template>
              Please leave out private details about other people.
            </p>
          </div>
          <div>
            <label for="ask-email" class="block mb-2 text-lg font-semibold">Email <span class="font-normal">(optional)</span></label>
            <input
              id="ask-email"
              name="email"
              type="email"
              maxlength="254"
              autocomplete="email"
              class="ask-control"
              aria-describedby="ask-privacy"
            />
          </div>
          <p id="ask-privacy" class="pt-1 text-sm leading-relaxed text-gray-600">
            Submissions go privately to the site owner through Netlify. If you
            leave an email address, it’s only for a reply or follow-up. We’ll ask
            before publishing anything you send.
          </p>
          <button type="submit" class="button">
            Send to Ask Graig
          </button>
        </form>

        <aside class="mt-16 border-t border-gray-300 pt-6" aria-labelledby="archive-story">
          <h2 id="archive-story" class="mb-3 text-lg text-green-500 font-secondary">From the archive</h2>
          <p>
            A sketch of Graig from around 1855 shows the old fives alley at
            Maher’s Hill, where people played a game a bit like handball.
            <a
              class="underline"
              href="https://www.kilkennylibrary.ie/media/qzgbasvr/mary_bur_book_6-1.pdf#page=33"
              target="_blank" rel="noopener noreferrer"
            >See Mary Burtchaell’s sketch and the Historical Society’s notes</a>.
          </p>
        </aside>
      </div>
    </main>
  </div>
</template>

<script>
import { pageSeo } from '@/utils/seo';

export default {
  data() {
    return { topic: '' };
  },
  mounted() {
    if (this.$route.query.topic === 'business-listing') {
      this.topic = 'business-listing';
    }
  },
  setup() {
    useHead(pageSeo({
      title: 'Ask Graig | Village of the Monks',
      meta: [{
        key: 'description',
        name: 'description',
        content: 'Ask a question or share a memory about Graiguenamanagh and Tinnahinch.',
      }],
    }, 'https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg'));
  },
};
</script>

<style scoped>
.ask-control {
  background-color: var(--color-surface-white);
  border: 2px solid var(--color-border-subtle);
  border-radius: 0.35rem;
  box-shadow: 0 1px 2px var(--color-shadow-ink);
  color: var(--color-brand-ink);
  display: block;
  font-size: 1rem;
  line-height: 1.35;
  min-height: 2.75rem;
  padding: 0.55rem 0.8rem;
  width: 100%;
}

.ask-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10' viewBox='0 0 16 10'%3E%3Cpath d='m2 2 6 6 6-6' fill='none' stroke='%23354c5f' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'/%3E%3C/svg%3E");
  background-position: right 0.85rem center;
  background-repeat: no-repeat;
  background-size: 0.9rem auto;
  cursor: pointer;
  padding-right: 2.9rem;
}

.ask-message {
  min-height: 7.5rem;
  resize: vertical;
}

.ask-control:focus {
  border-color: var(--color-brand-green);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-brand-green) 25%, transparent);
  outline: 0;
}

.ask-control:hover:not(:focus) {
  border-color: var(--color-text-muted);
}
</style>
