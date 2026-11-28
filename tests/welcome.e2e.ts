import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

// モデルを呼ばない決定論的テスト（docs/test-cases.md の TC-01〜04）
describe('ようこそ画面', () => {
  test('TC-01 トップにボタンが表示される', async ({ app, screen }) => {
    await app.open('/');

    await expect(screen.getByRole('button', 'ようこそ画面へ')).toBeVisible();
    await app.screenshot('home');
  });

  test('TC-02 ボタンを押すと遷移して挨拶が表示される', async ({ app, screen, browser }) => {
    await app.open('/');

    await screen.getByRole('button', 'ようこそ画面へ').tap();

    await expect(browser).toHaveURL('/welcome');
    await expect(screen.getByRole('heading', 'ようこそゲストさん')).toBeVisible();
  });

  test('TC-03 ケーキがアニメーション付きで表示される', async ({ app, screen, browser }) => {
    await app.open('/');

    await screen.getByRole('button', 'ようこそ画面へ').tap();

    await expect(screen.getByRole('img', 'お祝いのケーキ')).toBeVisible();
    const animationName = await browser.evaluate(
      () => getComputedStyle(document.querySelector('.cake')!).animationName,
    );
    expect(animationName).toBe('cake-drop');

    // 落下が終わってから撮影する（炎は無限ループなので待たない）
    await browser.evaluate(async () => {
      await Promise.all(document.querySelector('.cake')!.getAnimations().map((a) => a.finished));
      return null;
    });
    await app.screenshot('welcome');
  });

  test('TC-04 /welcome を直接開いても表示される', async ({ app, screen }) => {
    await app.open('/welcome');

    await expect(screen.getByRole('heading', 'ようこそゲストさん')).toBeVisible();
    await expect(screen.getByRole('img', 'お祝いのケーキ')).toBeVisible();
  });
});
