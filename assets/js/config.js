/*
 * Instellingen van Oefenlab.
 *
 * Zolang supabaseUrl en supabaseAnonKey leeg zijn, werkt de site zonder accounts:
 * de voortgang blijft dan alleen in de browser van de leerling.
 *
 * Invullen: Supabase → Project Settings → API Keys. De publishable (anon) sleutel mag openbaar
 * in deze code staan; de beveiliging zit in de regels van supabase/schema.sql.
 * Gebruik hier NOOIT de "service_role" sleutel.
 */
// de vakken van CCVX Oefenen; het eerste is het standaardvak (menu, inloggen)
window.OEFENLAB_VAKKEN = [{ id: 'wiskunde-a', titel: 'Wiskunde A' }];

// Pas je dit bestand aan? Verhoog dan ?v= bij config.js in alle html-bestanden (nu open-1).
// Accounts staan uit (besluit 26 november 2026: eerst een open versie zonder inloggen).
// Weer aanzetten: zet hier de Project URL en de publishable sleutel terug, zie git-geschiedenis.
// Was: supabaseUrl 'https://uycvaepnemwrynjzxied.supabase.co'
window.OEFENLAB_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
};
