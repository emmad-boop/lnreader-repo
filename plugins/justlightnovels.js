export default {
  id: "justlightnovels",
  name: "Just Light Novels",
  site: "https://www.justlightnovels.com",

  async search(query) {
    const url = this.site + "/?s=" + encodeURIComponent(query);
    return [
      {
        title: "Search manually on site",
        url
      }
    ];
  },

  async getChapters(novelUrl) {
    return [];
  },

  async getChapterContent(chapterUrl) {
    return "";
  }
};
