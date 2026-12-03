const { ClusterManager } = require("discord-hybrid-sharding");
const config = require('./src/config.js');

config.clients.forEach((clientConfig, index) => {
  new ClusterManager("./src/nothing.js", {
    restarts: {
      max: 5,
      interval: 1000,
    },
    respawn: true,
    mode: "worker",
    token: clientConfig.token,
    totalShards: typeof clientConfig.shards === 'string' ? clientConfig.shards : (parseInt(clientConfig.shards) || 1),
    shardsPerClusters: parseInt(clientConfig.perCluster) || 1,
    clusterData: { CLIENT_INDEX: index },
  })
  .on("shardCreate", (cluster) => {
    console.log(`Launched cluster ${cluster.id}`);
  })
  .on("debug", (info) => {
    console.log(`${info}`);
  })
  .spawn({ timeout: -1 });
});