import { projects } from "@/data/projects";
import { baseUrl } from "@/lib/utils";
export default function sitemap() {
  return ["", ...projects.map((p) => "projects/" + p.slug)].map((path) => ({
    url: new URL(path, baseUrl).href,
  }));
}
