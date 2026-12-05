import { defineConfig } from "vite";

// Réécrit les chemins "/assets/..." vers "/formation-ambassadeurs/assets/..." lors du build
function rewriteAssetPaths() {
  const basePrefix = "/formation-ambassadeurs";
  return {
    name: "rewrite-asset-paths-for-github-pages",
    transform(code: string, id: string) {
      if (!/\.(ts|tsx|js|jsx|html|css)$/.test(id)) {
        return null;
      }
      if (!code.includes("/assets/")) {
        return null;
      }
      return {
        code: code.replaceAll('"/assets/', `"${basePrefix}/assets/`).replaceAll("'/assets/", `'${basePrefix}/assets/`),
        map: null,
      };
    },
  };
}

async function getPlugins() {
  const plugins: unknown[] = [rewriteAssetPaths()];
  try {
    const reactPlugin = await import("@vitejs/plugin-react");
    plugins.unshift(reactPlugin.default());
  } catch {
    // Continuer sans @vitejs/plugin-react s'il n'est pas installé
  }
  return plugins;
}

export default defineConfig(async () => ({
  plugins: await getPlugins(),
  base: "/formation-ambassadeurs/",
}));
