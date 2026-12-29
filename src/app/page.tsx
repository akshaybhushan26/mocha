import { site, gate } from "@/content/site-config";
import { assemble } from "@/content";
import { authorized } from "@/lib/auth";
import Gate from "@/components/Gate";
import Story from "@/components/Story";
export default async function Page() {
  const open = await authorized();
  const theme = Object.fromEntries(
    Object.entries(site.theme).map(([k, v]) => ["--" + k, v]),
  );
  return (
    <main style={theme as React.CSSProperties}>
      {open ? <Story data={assemble().data} /> : <Gate text={gate} />}
    </main>
  );
}
