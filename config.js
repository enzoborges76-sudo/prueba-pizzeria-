// Lo único que hay que cambiar: los dos datos que da Supabase.
const SUPABASE_URL = "PEGAR_URL";
const SUPABASE_CLAVE = "PEGAR_CLAVE";

// Conexión con la base de datos (no tocar)
const conectado = SUPABASE_URL.startsWith("https://");
const db = conectado ? supabase.createClient(SUPABASE_URL.trim(), SUPABASE_CLAVE.trim()) : null;
