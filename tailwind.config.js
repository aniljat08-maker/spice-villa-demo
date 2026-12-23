/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      cream: "var(--bg)", peach: "var(--bg-alt)", line: "var(--border)",
      primary: "var(--primary)", "primary-dark": "var(--primary-dark)",
      chili: "var(--secondary)", leaf: "var(--accent)", gold: "var(--gold)",
      ink: "#1A1410", body: "#4A4038", muted: "#6F6358",
    },
    fontFamily: { display: ["Fraunces", "serif"], sans: ["Poppins", "sans-serif"] },
    boxShadow: { warm: "0 10px 40px rgba(255,122,0,0.12)" },
  } },
};
