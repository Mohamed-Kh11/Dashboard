const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  i18n: {
    locales: ["en", "ar"], // Add all your supported locales
    defaultLocale: "en"
  }
};

module.exports = withNextIntl(nextConfig);
