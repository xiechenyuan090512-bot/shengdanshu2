/* 网站配置：GitHub Pages 使用相对路径即可。 */
window.APP_CONFIG = {
  /* 默认从仓库内读取；更新此 JSON 并推送到 GitHub 即可更新寻人资料。 */
  posterApiUrl: './data/posters.json',
  posterTimeoutMs: 10000,
  posterIntroMs: 5200,
  /* 背景音乐：替换 audio/bgm.mp3 即可换歌（根目录与 app/src/main/assets/www/ 两处都要放）。 */
  bgmUrl: './audio/bgm.mp3',
  /* 如需自托管 Three.js，可将 three.min.js 放入 vendor/ 并保持此路径。 */
  threeLocalPath: './vendor/three.min.js'
};
