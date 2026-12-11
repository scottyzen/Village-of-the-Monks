<template>
  <div>
    <app-masthead
      featuredImage="https://res.cloudinary.com/odriscolls/image/upload/q_auto,f_auto/v1584304561/main-header-large.jpg"
    />
    <main class="container">
      <div class="mx-auto max-w-xl">
        <h1 class="title">
          <small>Community</small>
          Ask Graig
        </h1>
        <p class="mt-4">
          Wondering about an old building or a name you’ve heard all your life?
          Ask a question about Graig or Tinnahinch, share a memory, or tell us
          about an old photo. You don’t need an account.
        </p>

        <form
          class="mt-8 space-y-5"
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
            <label for="ask-topic" class="block mb-1 font-semibold">What’s on your mind?</label>
            <select id="ask-topic" name="topic" class="w-full rounded border border-gray-500 bg-white p-2" required>
              <option value="">Choose one</option>
              <option value="question">Ask a question</option>
              <option value="memory">Share a memory</option>
              <option value="photo-lead">Tell us about an old photo</option>
            </select>
          </div>
          <div>
            <label for="ask-message" class="block mb-1 font-semibold">Your question or story</label>
            <textarea
              id="ask-message"
              name="message"
              rows="5"
              maxlength="2000"
              class="w-full rounded border border-gray-500 bg-white p-2"
              aria-describedby="ask-message-note"
              required
            ></textarea>
            <p id="ask-message-note" class="mt-1 text-sm">
              For a photo, tell us what it shows and roughly when it was taken.
              Please leave out private details about other people.
            </p>
          </div>
          <div>
            <label for="ask-email" class="block mb-1 font-semibold">Email (optional)</label>
            <input
              id="ask-email"
              name="email"
              type="email"
              maxlength="254"
              autocomplete="email"
              class="w-full rounded border border-gray-500 bg-white p-2"
              aria-describedby="ask-privacy"
            />
          </div>
          <p id="ask-privacy" class="text-sm">
            Submissions go privately to the site owner through Netlify. If you
            leave an email address, it’s only for a reply or follow-up. We’ll ask
            before publishing anything you send.
          </p>
          <button type="submit" class="rounded bg-yellow-400 px-5 py-2 font-semibold text-yellow-900 hover:bg-yellow-500">
            Send to Ask Graig
          </button>
        </form>

        <aside class="mt-14 border-t border-gray-300 pt-6" aria-labelledby="archive-story">
          <h2 id="archive-story" class="mb-2 text-lg text-green-500 font-secondary">From the archive</h2>
          <p>
            A sketch of Graig from around 1855 shows the old fives alley at
            Maher’s Hill, where people played a game a bit like handball.
            <a
              class="underline"
              href="https://www.kilkennylibrary.ie/media/qzgbasvr/mary_bur_book_6-1.pdf#page=33"
            >See Mary Burtchaell’s sketch and the Historical Society’s notes</a>.
          </p>
        </aside>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: 'Ask Graig | Village of the Monks',
      meta: [{
        hid: 'description',
        name: 'description',
        content: 'Ask a question or share a memory about Graiguenamanagh and Tinnahinch.',
      }],
    };
  },
};
</script>
