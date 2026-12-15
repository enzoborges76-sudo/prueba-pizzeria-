// Lo único que hay que cambiar: los dos datos que da Supabase.
const SUPABASE_URL = "https://szevizpdvoqxzkoemyxb.supabase.co";
const SUPABASE_CLAVE = "sb_publishable_oErSgm_XKdkKAEpEOhLK9g_E853GQse";

// Conexión con la base de datos (no tocar)
const conectado = SUPABASE_URL.startsWith("https://");
const db = conectado ? supabase.createClient(SUPABASE_URL.trim(), SUPABASE_CLAVE.trim()) : null;
