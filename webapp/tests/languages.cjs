const url=require('./app-url.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const languageChecks={
  de:['Gemälde betreten','Zum Werk','Steuerung','Gehen','Draufsicht','Vollbild'],
  en:['Enter the painting','About the work','Controls','Walk','Top view','Full screen'],
  nl:['Stap in het schilderij','Over het werk','Bediening','Wandelen','Bovenaanzicht','Volledig scherm']
};
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader']});
  try {
    const errors=[];
    const page=await browser.newPage({locale:'nl-BE',viewport:{width:1366,height:840},reducedMotion:'reduce'});
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto(url);
    const menu=page.locator('#language');
    const check=async lang=>{
      await page.waitForFunction(code=>document.documentElement.lang===code&&document.querySelector('#enter span').textContent!=='',lang);
      const [enter,about,help,walk,art,full]=languageChecks[lang];
      assert.equal(await page.textContent('#current-language'),lang.toUpperCase());
      assert.equal(await page.textContent('#enter'),enter);
      assert.equal(await page.getAttribute('#info','aria-label'),about);
      assert.equal(await page.textContent('#controls-title'),help);
      assert.equal(await page.textContent('[data-mode=walk]'),walk);
      assert.equal(await page.textContent('#controls dt'),art);
      assert.equal(await page.getAttribute('#fullscreen','aria-label'),full);
      assert.match(await page.textContent('#about'),/© 2026 kotori web solutions Maren Arnhold, Berlin/);
      assert.ok((await page.getAttribute('#license','href')).endsWith('deed.'+lang));
      assert.equal(await page.locator('#controls dd kbd').count(),7);
    };
    await check('nl');
    assert.equal(await menu.inputValue(),'auto');
    await menu.selectOption('en');
    await check('en');
    await page.reload();await check('en');
    assert.equal(await menu.inputValue(),'en');
    await menu.selectOption('auto');await check('nl');
    await page.reload();await check('nl');
    await page.evaluate(()=>document.fonts.ready);
    const verifyLayout=async mode=>{
      const widths=[320,360,375,390,396,412,441,465,480,640,760,800,1024,1440];
      for(const width of widths){
        await page.setViewportSize({width,height:width===760?360:830});
        const problems=await page.evaluate(()=>{
          const boxes=[...document.querySelectorAll('.identity,nav,footer>div,#legal-links,#altitude,#move')].filter(el=>el.offsetWidth>0);
          const issues=[];
          for(const [i,el] of boxes.entries()){
            const a=el.getBoundingClientRect();
            const name=el.id||el.className||el.tagName;
            if(a.left<-.5||a.right>innerWidth+.5||a.top<0||a.bottom>innerHeight+.5)issues.push(name+' outside');
            for(const other of boxes.slice(0,i)){
              const b=other.getBoundingClientRect();
              if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)issues.push(name+' overlaps '+(other.id||other.className));
            }
          }
          return issues;
        });
        if(problems.length)errors.push([mode,width,problems]);
      }
    };
    await verifyLayout('art');
    await page.click('#info');await page.waitForSelector('#about[open]');await page.keyboard.press('Escape');
    await page.click('#enter');await page.waitForSelector('#world');
    for(const lang of ['en','de','nl']){
      await menu.selectOption(lang);await check(lang);
      assert.equal(await page.getAttribute('body','data-view'),'walk');
      assert.equal(await page.textContent('#switchView'),languageChecks[lang][4]);
      assert.ok((await page.textContent('#hint')).length>15);
      await page.click('#help');await page.waitForSelector('#controls[open]');await page.click('#controls .close');
    }
    await page.click('[data-mode=fly]');
    await verifyLayout('fly');
    await page.click('#switchView');
    await page.click('#actual');
    await menu.selectOption('de');await check('de');
    assert.equal((await page.locator('#painting').boundingBox()).width,4724);
    await page.close();
    for(const [locale,expected] of [['de-CH','de'],['en-GB','en'],['es-ES','en']]){
      const other=await browser.newPage({locale});
      await other.addInitScript(()=>Object.defineProperty(window,'localStorage',{get:()=>{throw new Error('Storage disabled')}}));
      await other.goto(url);
      await other.waitForFunction(()=>document.querySelector('#enter span').textContent!=='');
      assert.equal(await other.getAttribute('html','lang'),expected);
      await other.selectOption('#language','nl');
      assert.equal(await other.getAttribute('html','lang'),'nl');
      await other.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Passed: language detection, manual selection, reload, automatic reset, blocked storage, dialogs, zoom, walk, flight and layout.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})
