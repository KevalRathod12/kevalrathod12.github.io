import profile from "../content/profile.json";
export const p = profile;
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path = "") => base + "/" + path.replace(/^\/+/, "");
export const web = (v = "") => (/^https?:\/\//i.test(v) ? v : "");
export const file = (v = "") => (v ? web(v) || url(v) : "");
export const contact = (subject = "Analytics project enquiry") =>
  "mailto:" + p.email + "?subject=" + encodeURIComponent(subject);
export const arr = (a: any) => (Array.isArray(a) ? a.filter(Boolean) : []);
function load(files: Record<string, any>, check = true) {
  const entries = Object.values(files)
    .filter((x) => x.published === true)
    .sort(
      (a, b) =>
        (a.order ?? 99) - (b.order ?? 99) || a.title.localeCompare(b.title),
    );
  const paths = new Set();
  for (const x of entries) {
    if (
      check &&
      (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.slug) || paths.has(x.slug))
    )
      throw Error("Invalid or duplicate slug for " + x.title);
    paths.add(x.slug);
  }
  return entries;
}
export const projects = load(
  import.meta.glob("../content/projects/*.json", {
    eager: true,
    import: "default",
  }),
);
export const services = load(
  import.meta.glob("../content/services/*.json", {
    eager: true,
    import: "default",
  }),
);
export const certs = load(
  import.meta.glob("../content/certificates/*.json", {
    eager: true,
    import: "default",
  }),
  false,
);
export const pathFor = (i: any) =>
  url((i.question ? "projects/" : "services/") + i.slug + "/");
