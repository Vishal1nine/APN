// Tailwind CSS runs through PostCSS so it works with both the Webpack and Turbopack builds.
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
