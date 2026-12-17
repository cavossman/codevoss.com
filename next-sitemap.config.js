/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://codevoss.com/',
    generateRobotsTxt: true,
    sitemapSize: 7000,
    // Every build would stamp every page as just changed, which search engines learn to ignore.
    autoLastmod: false,
}