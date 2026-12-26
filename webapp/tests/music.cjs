const url=require('./app-url.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true,args:['--mute-audio','--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({locale:'de-DE',reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.setDefaultTimeout(12000);
    await page.goto(url);
    const audio=page.locator('audio');
    const tracks=page.locator('[data-audio]');
    const playing=async index=>{
      await page.waitForFunction(i=>{
        const a=document.querySelector('audio');
        return document.querySelectorAll('[data-audio]')[i].classList.contains('selected')&&
          !a.paused&&a.currentTime>.1&&Number.isFinite(a.duration);
      },index);
    };
    assert.equal(await audio.evaluate(a=>a.paused && !a.currentSrc),true);
    await page.click('#music');
    assert.equal(await tracks.count(),2);
    await tracks.first().click();
    await playing(0);
    const first=await audio.evaluate(a=>a.duration);
    await page.click('#mute');
    assert.equal(await audio.evaluate(a=>a.muted),true);
    await page.click('#mute');
    await page.locator('#volume').focus();await page.keyboard.press('ArrowRight');
    assert.equal(await audio.evaluate(a=>a.volume),.36);
    await page.locator('#position').focus();await page.keyboard.press('End');
    await playing(1);
    const second=await audio.evaluate(a=>a.duration);
    assert.notEqual(first,second);
    console.log('Both tracks decoded, lengths in seconds:', first,second);
    await tracks.nth(1).click();
    assert.equal(await audio.evaluate(a=>a.paused),true);
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#player').isHidden());
    await page.keyboard.press('m');
    await playing(1);
    await page.click('#enter');await page.waitForSelector('#world');
    await page.selectOption('#language','nl');
    await page.click('#music');
    assert.equal(await tracks.first().textContent(),'Versie 1');
    await playing(1);
    await audio.evaluate(a=>a.currentTime=a.duration-.3);
    await playing(0);
    await tracks.nth(1).click();await playing(1);
    await page.keyboard.press('m');
    assert.equal(await audio.evaluate(a=>a.paused),true);
    await page.click('#close-player');
    await page.click('#switchView');
    assert.ok(await page.locator('#music-error').isHidden());
    assert.deepEqual(errors,[]);
    console.log('Passed: opt-in, mute, volume, seek, track change, continuous playback, language, pause and loop.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
