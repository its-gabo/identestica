/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://identestica.vercel.app",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  additionalPaths: async (config) => {
    const extraPages = [
      "dla-stomatologa",
      "dla-technika",
      "kontakt",
      "o-nas",
      "realizacje",
      "zamowienie",
    ];

    return extraPages.map((slug) => ({
      loc: `${config.siteUrl}/${slug}`,
      changefreq: "weekly",
      priority: 0.7,
    }));
  },
};
