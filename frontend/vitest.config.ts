// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["lib/**/*.test.ts", "components/**/*.test.tsx"]
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname)
        }
    }
});
