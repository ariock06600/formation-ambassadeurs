import { defineConfig } from "vite";

// Charge @vitejs/plugin-react s'il est présent dans le projet, sinon continue sans bloquer
async function getPlugins() {
  try {
    const reactPlugin = await import("@vitejs/plugin-react");
    return [reactPlugin.default()];
  } catch {
    return [];
  }
}

export default defineConfig(async () => ({
  plugins: await getPlugins(),
  base: "/formation-ambassadeurs/",
}));
