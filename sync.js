// Live-Synchronisation über Supabase: eine Tabelle "board", Änderungen kommen per Realtime.
window.FamilySync = (function () {
  const cfg = window.FAMILY_CONFIG || {};
  const ready = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
  const sb = ready ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: "leeway-familienboard-auth" }
  }) : null;
  let channel = null;

  async function session() {
    const { data } = await sb.auth.getSession();
    return data.session;
  }
  const needEmail = !cfg.familyEmail;
  async function login(email, password) {
    const { error } = await sb.auth.signInWithPassword({ email: cfg.familyEmail || email, password });
    if (error) throw error;
  }
  async function logout() {
    if (channel) { await sb.removeChannel(channel); channel = null; }
    await sb.auth.signOut();
  }
  async function loadAll() {
    const rows = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await sb.from("board").select("col,id,data").range(from, from + 999);
      if (error) throw error;
      rows.push(...data);
      if (data.length < 1000) break;
    }
    return rows;
  }
  function subscribe(onChange, onStatus) {
    if (channel) return;
    channel = sb.channel("board-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "board" }, onChange)
      .subscribe(onStatus);
  }
  async function set(col, id, data) {
    const { error } = await sb.from("board").upsert({ col, id, data, updated_at: new Date().toISOString() });
    if (error) throw error;
  }
  async function remove(col, id) {
    const { error } = await sb.from("board").delete().eq("col", col).eq("id", id);
    if (error) throw error;
  }
  function onAuth(cb) { if (sb) sb.auth.onAuthStateChange(cb); }
  return { ready, needEmail, session, login, logout, loadAll, subscribe, set, remove, onAuth };
})();
