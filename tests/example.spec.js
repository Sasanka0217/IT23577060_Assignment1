const { test, expect } = require('@playwright/test');

/* ===================================== 
   TEST CASES 
===================================== */

const testCases = [
  // ---------- PASS CASES (25 Shown) ----------
  { id: 'Pass_01', input: 'mama gedhara yanavaa.', expected: 'මම ගෙදර යනවා.' },
  { id: 'Pass_02', input: 'mata kavi liyanna puLuvani, haebaeyi kiyanna baee.', expected: 'මට කවි ලියන්න පුළුවනි, හැබැයි කියන්න බෑ.'},
  { id: 'Pass_03', input: 'vaeda ivara vunaama api kathaa karamu.', expected: 'වැඩ ඉවර වුනාම අපි කතා කරමු.'},
  { id: 'Pass_04', input: 'oyaa heta enavadha?', expected: 'ඔයා හෙට එනවද?'},
  { id: 'Pass_05', input: 'karuNaakaralaa vathura dhenna.', expected: 'කරුණාකරලා වතුර දෙන්න.'},
  { id: 'Pass_06', input: 'mata vathura oonee.', expected: 'මට වතුර ඕනේ.'},
  { id: 'Pass_07', input: 'mama ehema karannee naehae.', expected: 'මම එහෙම කරන්නේ නැහැ.'},
  { id: 'Pass_08', input: 'suba udhaeesanak!', expected: 'සුබ උදෑසනක්!'},
  { id: 'Pass_09', input: 'karuNaakaralaa velaava kiyanna.', expected: 'කරුණාකරලා වෙලාව කියන්න.'},
  { id: 'Pass_10', input: 'velaava kiyanna puLuvandha?', expected: 'වෙලාව කියන්න පුළුවන්ද?'},
  { id: 'Fail_11', input: 'oya loku wadak kala.', expected: 'ඔයා ලොකු වැඩක් කළා.'},
  { id: 'Pass_12', input: 'mata beheth one.', expected: 'මට බෙහෙත් ඕන.'},
  { id: 'Pass_13', input: 'api hondatama karamu.', expected: 'අපි හොඳටම කරමු.'},
  { id: 'Pass_14', input: 'meka hari amaru.', expected: 'මේක හරි අමාරු.' },
  { id: 'Pass_15', input: 'oyaa enne kawadha?', expected: 'ඔයා එන්නේ කවදා?'},
  { id: 'Pass_16', input: 'mama dhaen vaeda', expected: 'මම දැන් වැඩ'},
  { id: 'Pass_17', input: 'kathaa karanna', expected: 'කතා කරන්න'},
  { id: 'Pass_18', input: 'hemin hemin', expected: 'හෙමින් හෙමින්'},
  { id: 'Pass_19', input: 'eyaa ee potha kiyevvaa.', expected: 'එයා ඒ පොත කියෙව්වා.'},
  { id: 'Pass_20', input: 'eyaa dhaen pothak kiyavannavaa.', expected: 'එයා දැන් පොතක් කියවන්නවා.'},
  { id: 'Pass_21', input: 'api heta thiiranaya karamu.', expected: 'අපි හෙට තීරනය කරමු.'},
  { id: 'Pass_22', input: 'mata heta enna baee.', expected: 'මට හෙට එන්න බෑ.'},
  { id: 'Pass_23', input: 'hari, mama eeka dhennam haebaeyi oyaa mata poddak udhavu karanna oonee.', expected: 'හරි, මම ඒක දෙන්නම් හැබැයි ඔයා මට පොඩ්ඩක් උදවු කරන්න ඕනේ.'},
  { id: 'Pass_24', input: 'karuNaakara mata aethulata enna puLuvandha?', expected: 'කරුණාකර මට ඇතුලට එන්න පුළුවන්ද?'},
  { id: 'Pass_25', input: 'photo eka Facebook post karanna.', expected: 'photo එක Facebook post කරන්න.'},

  // ---------- FAIL CASES (10) ----------
  { id: 'Fail_01', input: 'oyaa heta enavadha nathnam mama thiranayak gannavaa.', expected: 'ඔයා හෙට එනවද නැත්නම් මම තීරනයක් ගන්නවා.'},
  { id: 'Fail_02', input: 'ela kiri machan, api heta set vemu neda?', expected: 'එල කිරි මචන්, අපි හෙට සෙට් වෙමු නේද?'},
  { id: 'Fail_03', input: 'suba udhaeesanak! mama dhaen office ekata aava. karuNaakaralaa oyaa gava thiyena report eka puLuvannam mata ikmanata evanna. nathnam mata heta meeting ekata eeka oona venavaa. siraavata meeka loku udhavvak. sththuthi! api passee set vela kathaa karamu.', expected: 'සුබ උදෑසනක්! මම දැන් office එකට ආවා. කරුණාකරලා ඔයා ගව තියෙන report එක පුළුවන්නම් මට ඉක්මනට එවන්න. නත්නම් මට හෙට meeting එකට ඒක ඕන වෙනවා. සිරාවට මේක ලොකු උදව්වක්. ස්ත්තුති! අපි පස්සේ සෙට් වෙල කතා කරමු.'},
  { id: 'Fail_04', input: 'api paasal yanavaa.', expected: 'අපි   පාසල්   යනවා.'},
  { id: 'Fail_05', input: 'matapaankannaoonee', expected: 'මට පාන් කන්න ඕනේ'},
  { id: 'Fail_06', input: 'WiFi password eeka kiyanna.', expected: 'WiFi password එක කියන්න.'},
  { id: 'Fail_07', input: 'I have Rs. 5000.', expected: 'මට Rs. 5000 තියනවා.'},
  { id: 'Fail_08', input: 'Today at 5:00 PM, we will meet.', expected: 'අද 5:00 PM, අපි හමුවෙන්නෙ.'},
  { id: 'Fail_09', input: 'adya dina paasal adhyaapana kriyaakaariithvaya avamaangika thiththa yakada vassayak heethuven baadhaavata lak vee athara daruvan ha guruvarun boho pradesha wala paasal nomæthi lesa niyama karala thibuna bava adhyaapana amaathyaanshaya sandahan kaLeeya', expected: 'අද දිනයේ පාසල් අධ්‍යාපන ක්‍රියාකාරීත්වය අධික වැසි හේතුවෙන් බාධාවට ලක්ව ඇති අතර දරුවන් හා ගුරුවරුන් බොහෝ ප්‍රදේශවල පාසල් නොමැති ලෙස නියම කරලා තිබූ බව අධ්‍යාපන අමාත්‍යාංශය සඳහන් කළේය.' },
  { id: 'Fail_10', input: 'TikTok video ekak balanava.', expected: 'TikTok video එකක් බලනවා.'},
];

test.describe('Singlish → Sinhala Transliteration Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/singlish-to-sinhala');
  });

  // Functional Transliteration Tests
  for (const data of testCases) {
    test(`Test ${data.id} | ${data.input}`, async ({ page }) => {
      const inputArea = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
      const outputArea = page.locator('.card', {
        has: page.locator('.panel-title', { hasText: 'Sinhala' })
      }).locator('.w-full.h-80');

      await inputArea.fill(data.input);
      await expect(outputArea).not.toHaveText('', { timeout: 8000 });

      const actualValue = (await outputArea.innerText()).trim();
      expect(actualValue).toBe(data.expected);
    });
  }

  /* ===================================== 
     UI TEST CASE: Neg_UI_06 
     Verification of Dark Mode Text Contrast
  ===================================== */
  test('Neg_UI_06 | Dark Mode Text Contrast Verification', async ({ page }) => {
    // 1. Locate the Theme Toggle button (assuming it's the moon/sun icon or labeled 'Theme')
    const themeToggle = page.locator('button >> internal:has-text=/theme|dark|light/i').first();
    
    // 2. Switch to Dark Mode
    if (await themeToggle.isVisible()) {
        await themeToggle.click();
    }

    // 3. Enter text to generate output
    const inputArea = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const outputArea = page.locator('.card', {
        has: page.locator('.panel-title', { hasText: 'Sinhala' })
    }).locator('.w-full.h-80');

    await inputArea.fill('Dark mode test');

    // 4. Verify CSS Contrast: Text color should not be Black (#000000) on a Dark background
    const textColor = await outputArea.evaluate((el) => window.getComputedStyle(el).color);
    
    console.log(`Neg_UI_06 - Detected Text Color in Dark Mode: ${textColor}`);

    // Expecting text to be white/light (rgb 255, 255, 255) and NOT black (0, 0, 0)
    expect(textColor).not.toBe('rgb(0, 0, 0)');
  });
});