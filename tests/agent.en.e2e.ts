import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

// 画面は日本語のまま、指示と判定だけを英語にする
describe('welcome screen (English instructions)', () => {
  test('TC-06 greets the guest and shows a cake', async ({ app, agent, browser }) => {
    await app.open('/');

    await agent.act('go to the welcome screen');

    await expect(browser).toHaveURL('/welcome');
    await agent.assert('a greeting welcoming a guest and a drawing of a cake with candles are shown');
  });
});
