import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "AxpoOS",
  url: "https://axpo-os.vercel.app",
  repository: "https://github.com/dev-ahmed-ragab/axpo-os",
  version: packageJson.version,
  copyright: `© ${currentYear}, AxpoOS. Built by Ahmed Ragab.`,
  meta: {
    title: "AxpoOS: Next-Gen Enterprise Operating System & Cloud Console",
    description:
      "Enterprise-grade business operating platform and administrative suite built with Next.js 16, React 19, Tailwind CSS v4, and shadcn/ui.",
  },
};
