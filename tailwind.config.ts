import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        dark: "#202124",
        "dark-light": "#292a2d",
        line: "#45474c",
        muted: "#bcbec3",
        primary: "#fd7d14",
        "primary-hover": "#ff9a45",
      },
    },
  },
  plugins: [],
};
export default config;
