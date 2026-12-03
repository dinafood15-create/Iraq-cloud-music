
module.exports = {
  clients: [
    {
      token: process.env.TOKEN1,
      prefix: '1',
      shards: 1,
      perCluster: 1,
    },
    {
      token: process.env.TOKEN2,
      prefix: '2',
      shards: 1,
      perCluster: 1,
    },
    {
      token: process.env.TOKEN3,
      prefix: '3',
      shards: 1,
      perCluster: 1,
    },
    {
      token: process.env.TOKEN4,
      prefix: '4',
      shards: 1,
      perCluster: 1,
    },
    {
      token: process.env.TOKEN5,
      prefix: '5',
      shards: 1,
      perCluster: 1,
    },
  ],
  clientId: process.env.CLIENT_ID || "1497945903296938004",
  ownerID: (process.env.OWNER_IDS || '772751470818754581').split('1200425785165623356'),
  SpotifyID: process.env.SPOTIFY_ID || 'e6f84fbec2b44a77bf35a20c5ffa54b8',
  SpotifySecret: process.env.SPOTIFY_SECRET || '498f461b962443cfaf9539c610e2ea81',
  ankushcolor: '#ff0000',
  bugReportChannel: "",
  embedColor: '#ff0000',
  supportServer: "https://discord.com/invite/zio",
  supportGuildId: "1221909487472869619",
  nodes: [
    {
      url: `lavalinkv4.serenetia.com:80`,
      name: `NOTHING`,
      auth: `https://dsc.gg/zio`,
      secure: false
    }
  ],
};

