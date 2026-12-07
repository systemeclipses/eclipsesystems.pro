module.exports = {
  ci: {
    collect: {
      startServerCommand: "pnpm --filter @eclipsesystems/web start",
      startServerReadyPattern: "Ready in",
      startServerReadyTimeout: 60000,
      url: [
        "http://127.0.0.1:3000/",
        "http://127.0.0.1:3000/features/custom-software",
        "http://127.0.0.1:3000/contact"
      ],
      numberOfRuns: 3,
      settings: { chromeFlags: "--no-sandbox --disable-dev-shm-usage" }
    },
    assert: {
      assertions: { "categories:performance": ["error", { minScore: 0.9 }] }
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" }
  }
};
