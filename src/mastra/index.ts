
import { Mastra } from '@mastra/core/mastra';
import { englishAgent } from './agents/english-agent';
import { CloudflareDeployer } from '@mastra/deployer-cloudflare';

export const mastra = new Mastra({
  workflows: { },
  agents: { englishAgent },
  
  deployer: new CloudflareDeployer({
    projectName: 'mastra-english-agent',
    workerNamespace: "test-agents",
    env: {
      ENVIRONMENT: "production",
      CF_API_TOKEN: "v5-3B_uTpWe5O7Ps-kVSpfk5upgnJaY8djk82-hv",
      CF_EMAIL: "zhangmoon778@gmail.com"
    },
  })
});
