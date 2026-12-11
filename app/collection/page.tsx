import Footer from "@/components/footer";
import { createClient } from "@/utils/supabase/server";
import { getSupabaseConfig } from "@/utils/supabase/config";

export const metadata = { title: "Collection - MINI COOKER" };
export const dynamic = "force-dynamic";

export default async function Collection() {
  if (!getSupabaseConfig()) {
    return (
      <>
        <main>
          <section>
            <h1>Our Collection.</h1>
            <p className="notice" role="alert">
              Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and
              NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to load the collection.
            </p>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const supabase = await createClient();
  const { data: minicookers, error } = await supabase.from("minicooker").select("id, name");

  return (
    <>
      <main>
        <section>
          <h1>Our Collection.</h1>
          <h2>Explore our range of elegant designs and finishes.</h2>
          {error ? (
            <p className="notice" role="alert">Could not load the collection: {error.message}</p>
          ) : minicookers?.length ? (
            <ul className="database-list">
              {minicookers.map((item) => <li key={item.id}>{item.name}</li>)}
            </ul>
          ) : (
            <p>No mini cookers are available yet.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
