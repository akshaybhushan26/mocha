import "server-only";
// Give each name a memory. Add rows for more.
import { site } from "./site-config";
export const names = [site.name, site.nickname, "", ""].map((name, i) => ({
  name,
  note:
    [
      "", // Akshita
      "", // Mocha
      "", // extra nickname
      "", // extra nickname
    ][i] || "",
}));
