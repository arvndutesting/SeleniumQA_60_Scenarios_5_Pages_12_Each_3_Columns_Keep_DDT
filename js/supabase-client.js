
// SeleniumQA.in - Supabase connection

const SUPABASE_URL = "https://ixkypehtszoyghrlsnau.supabase.co/";

// Replace this with your own sb_publishable_ key
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_R9YPl4KYYeccD2NSwUcmEA__m_Y0yBb";

if (!window.supabase) {
  console.error("Supabase library was not loaded.");
} else {
  window.seleniumQA = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  console.log("SeleniumQA Supabase client initialized.");

}
// Test Supabase authentication connection
window.seleniumQA.auth.getSession()
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase connection test failed:", error.message);
    } else {
      console.log("Supabase authentication test successful!");
      console.log("Current session:", data.session);
    }
  });

 // Test SeleniumQA database connection
async function testSeleniumQADatabase() {
  const { data, error } = await window.seleniumQA
    .from("profiles")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Database test failed:", error.message);
  } else {
    console.log("SeleniumQA database connection successful!");
    console.log("Profiles query result:", data);
  }
}

testSeleniumQADatabase();
