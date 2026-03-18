import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1773796552851&no_sw_cr=1');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('Mark it zero');
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3DMark%2Bit%2Bzero%26sca_esv%3D70d689a1971b3087%26source%3Dhp%26ei%3Dwvy5aefTEY-r0PEP9qOloQc%26iflsig%3DAFdpzrgAAAAAaboK0lP54hHr9NfHM-yv65yYqsbraXvh%26ved%3D0ahUKEwjnvK6Io6iTAxWPFTQIHfZRKXQQ4dUDCCg%26uact%3D5%26oq%3DMark%2Bit%2Bzero%26gs_lp%3DEgdnd3Mtd2l6IgxNYXJrIGl0IHplcm8yBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAESP1nUJ0mWLNacAF4AJABAJgBVaABsQWqAQIxMrgBA8gBAPgBAZgCDaAClQaoAgrCAgoQABgDGI8BGOoCwgILEAAYgAQYsQMYgwHCAg4QLhiABBiKBRixAxiDAcICDhAAGIAEGIoFGLEDGIMBwgIIEC4YgAQYsQPCAg4QLhiABBixAxjHARjRA8ICCxAuGIAEGMcBGNEDwgILEC4YgAQYsQMYgwHCAgUQLhiABMICBBAAGAPCAhEQLhiABBixAxiDARjHARjRA8ICCBAAGIAEGLEDwgIIEC4YsQMYgATCAgsQLhiABBjHARivAcICCBAuGIAEGOUEmAMJ8QWdIgR0x0fN0pIHAjEzoAemiAGyBwIxMrgHjAbCBwgwLjEuMTAuMsgHT4AIAQ%26sclient%3Dgws-wiz%26sei%3D1Py5aZa1LNqm0PEPpfnh0QU&q=EgRJ4Vq3GNX5580GIjD-eAuLDpxQEqkgWmXvvciN75c24SIcUh1WaxrFlf64dLmHsm4l61_j5BCNBR9kqPYyAVJaAUM');
  await page.locator('iframe[name="a-q5ctjjo9ymm5"]').contentFrame().getByText('I\'m not a robot').click();
});