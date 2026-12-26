const url=require('./app-url.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const titles={
  de:['Impressum','Datenschutz','Datenschutzerklärung','Widerspruchsrecht','7 Tage'],
  en:['Legal notice','Privacy','Privacy policy','right to object','7 days'],
  nl:['Colofon','Privacy','Privacyverklaring','recht van bezwaar','7 dagen']
};

(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader','--mute-audio']});
  try{
    const errors=[];
    const page=await browser.newPage({locale:'de-DE',viewport:{width:320,height:590},reducedMotion:'reduce'});
    page.setDefaultTimeout(15000);
    page.on('pageerror',err=>errors.push(err.message));
    page.on('request',req=>{
      const request=new URL(req.url());
      if(/^https?:$/.test(request.protocol)&&request.origin!==new URL(url).origin)errors.push(request.origin);
    });
    const open=async id=>{
      await page.waitForSelector('#'+id+'[open]');
      assert.equal(new URL(page.url()).hash,'#'+id);
      assert.equal(await page.locator('dialog[open]').count(),1);
      const fits=await page.locator('#'+id).evaluate(box=>{
        const area=box.querySelector('.legal-body');
        const rect=box.getBoundingClientRect();
        return rect.left>=0 && rect.top>=0 && rect.bottom<=innerHeight && rect.right<=innerWidth &&
          area.scrollWidth<=area.clientWidth+1 && area.clientHeight>0;
      });
      assert.ok(fits,'Legal dialog fits viewport');
    };
    const closed=()=>page.waitForFunction(()=>!location.hash&&!document.querySelector('dialog[open]'));
    await page.goto(url+'#datenschutz');
    await open('datenschutz');
    assert.match(await page.textContent('#privacy-copy'),/victory-boogie-woogie\.language/);
    await page.reload();
    await open('datenschutz');
    await page.keyboard.press('Escape');
    await closed();
    assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[]);
    // Test configuration changes in this tab only, without modifying files.
    const settings=async data=>{
      await page.evaluate(value=>{
        document.querySelector('#legal-details').textContent=value;
        window.dispatchEvent(new Event('languagechange'));
      },typeof data==='string'?data:JSON.stringify(data));
    };
    await settings({});
    assert.equal(await page.locator('.legal .draft').count(),2);
    const contact={street:'Test <123>',postalCode:'00000',email:'test@example.invalid',phone:'+49 0000 000',vatId:'TEST-1'};
    await settings(contact);
    assert.equal(await page.locator('#impressum .draft').count(),0);
    assert.equal(await page.locator('#datenschutz .draft').count(),1);
    const hosting={provider:'Test & Co.',serverLocation:'DE',logFields:['ip','time','status'],retentionDays:7,thirdCountryTransfer:false};
    await settings({...contact,hosting});
    for(const [lang,[imprint,privacy,title,objection,days]] of Object.entries(titles)){
      await page.selectOption('#language',lang);
      assert.deepEqual(await page.locator('#legal-links a').allTextContents(),[imprint,privacy]);
      assert.equal(await page.locator('.legal .draft').count(),0);
      await page.click('#legal-links a[href="#impressum"]');
      await open('impressum');
      assert.equal(await page.textContent('#imprint-title'),imprint);
      assert.match(await page.textContent('#imprint-copy'),/TEST-1/);
      assert.match(await page.textContent('#impressum .operator'),/Test <123>/);
      assert.equal(await page.getAttribute('#impressum a[href^="mailto:"]','href'),'mailto:'+contact.email);
      assert.equal(await page.getAttribute('#datenschutz a[href^="tel:"]','href'),'tel:+490000000');
      assert.ok((await page.getAttribute('.legal-license','href')).endsWith('deed.'+lang));
      await page.click('#impressum .legal-crosslink');
      await open('datenschutz');
      assert.equal(await page.textContent('#privacy-title'),title);
      const body=await page.textContent('#privacy-copy');
      for(const token of [days,objection,hosting.provider,'localStorage','TDDDG'])assert.ok(body.includes(token),token);
      assert.doesNotMatch(body,/[{}\[\]]/);
      await page.locator('#datenschutz .legal-body').focus();
      await page.keyboard.press('End');
      await page.waitForFunction(()=>document.querySelector('#datenschutz .legal-body').scrollTop>0);
      await page.goBack();
      await open('impressum');
      await page.click('#impressum .close');
      await closed();
    }
    await settings({...contact,hosting:{...hosting,retentionDays:0,logFields:[],thirdCountryTransfer:{nl:'TEST-EER'}}});
    assert.match(await page.textContent('#privacy-copy'),/geen toegangslogboeken.*TEST-EER/);
    assert.equal(await page.locator('.draft').count(),0);
    await settings('{');
    assert.equal(await page.locator('.draft').count(),2);
    await page.setViewportSize({width:1024,height:690});
    await page.click('#enter');
    await page.waitForSelector('body[data-view=walk] #world');
    await page.keyboard.press('m');
    await page.waitForFunction(()=>!document.querySelector('audio').paused);
    await page.click('#legal-links a[href="#datenschutz"]');
    await open('datenschutz');
    await page.keyboard.press('1');
    await page.keyboard.press('Escape');
    await closed();
    assert.equal(await page.getAttribute('body','data-view'),'walk');
    assert.ok(await page.locator('audio').evaluate(audio=>!audio.paused));
    await page.keyboard.press('h');
    assert.ok(await page.locator('#legal-links').isHidden());
    await page.keyboard.press('h');
    assert.ok(await page.locator('#legal-links').isVisible());
    assert.deepEqual(errors,[]);
    console.log('Passed: DE/EN/NL legal dialogs, deep links, mobile layout, manual details, logs, keyboard, 3D, audio and network requests.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
