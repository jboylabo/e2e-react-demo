import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { claudeCode } from '@e2e-dev/acp';

export default {
  // agent.* のステップは、手元の Claude Code のログイン（または ANTHROPIC_API_KEY）で実行される。
  agents: {
    default: { executor: claudeCode({ model: 'sonnet' }) },
  },
  targets: [{
    engine: web({ locale: 'ja-JP', reducedMotion: 'no-preference' }),
    app: {
      url: 'http://localhost:5173',
      command: {
        executable: 'pnpm',
        args: ['dev', '--port', '5173', '--strictPort'],
        reuseExisting: true,
        log: '.e2e/logs/app.log',
      },
    },
  }],
} satisfies E2EConfig;
