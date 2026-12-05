"use strict";

function hasLearningCloud({ url, publishableKey }) {
  try {
    const address = new URL(url);
    const trustedPage = location.protocol === "https:" || (location.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname));
    return trustedPage
      && address.protocol === "https:"
      && !address.username && !address.password && !address.search && !address.hash
      && address.pathname === "/"
      && /^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey);
  } catch {
    return false;
  }
}

async function connectLearningCloud(config, userChanged) {
  await new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.98.0";
    script.onload = resolve;
    script.onerror = () => reject(new Error("Could not load the account client"));
    document.head.append(script);
  });
  const client = window.supabase.createClient(config.url, config.publishableKey);
  client.auth.onAuthStateChange((event, session) => {
    // Defer callbacks that may call Supabase again until the auth lock is released.
    window.setTimeout(() => userChanged(session?.user ?? null), 0);
  });

  function result({ data, error }) {
    if (error) throw error;
    return data;
  }

  return {
    async signIn(email, password) {
      return result(await client.auth.signInWithPassword({ email, password }));
    },
    async signUp(email, password) {
      const returnTo = new URL(location.pathname, location.origin);
      returnTo.pathname = returnTo.pathname.replace(/\/index\.html$/, "/");
      if (!returnTo.pathname.endsWith("/")) returnTo.pathname += "/";
      return result(await client.auth.signUp({ email, password, options: { emailRedirectTo: returnTo.href } }));
    },
    async signOut() {
      result(await client.auth.signOut({ scope: "local" }));
    },
    async listWords(userId) {
      return result(await client.from("review_words").select("word,reviewed").eq("user_id", userId));
    },
    async saveWord(userId, word) {
      result(await client.from("review_words").upsert({ user_id: userId, word }, {
        onConflict: "user_id,word",
        ignoreDuplicates: true,
      }));
      return result(await client.from("review_words").select("word,reviewed").eq("user_id", userId).eq("word", word).single());
    },
    async setReviewed(userId, word, reviewed) {
      return result(await client.from("review_words").update({ reviewed }).eq("user_id", userId).eq("word", word).select("word,reviewed").single());
    },
  };
}
