import { baseUrl } from "@/lib/utils";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", baseUrl).href,
  };
}
