import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

describe('ようこそ画面（日本語の指示）', () => {
  test('TC-05 日本語の指示で挨拶とケーキを確認できる', async ({ app, agent, browser }) => {
    await app.open('/');

    await agent.act('ようこそ画面に移動する');

    await expect(browser).toHaveURL('/welcome');
    await agent.assert('ゲストを歓迎する挨拶と、ろうそくの立ったケーキの絵が表示されている');
  });
});
