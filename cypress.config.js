const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://api.reqres.in",
    setupNodeEvents(on, config) {
    },
  },
});
