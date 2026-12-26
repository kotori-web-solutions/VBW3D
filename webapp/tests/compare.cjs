// Compare the deployed painting with the reference JPEG from dist/assets.
// Freeze the raster backend to exclude GPU-, tile- and driver-specific rounding.
const url=require('./app-url.cjs');
const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true,
    args:['--disable-gpu','--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});
    const ref=await browser.newPage({viewport:page.viewportSize()});
    const errors=[];
    page.on('pageerror',msg=>errors.push(String(msg)));
    await page.goto(url);
    await page.evaluate(async()=>{await document.fonts.ready;await document.querySelector('#painting').decode()});
    const box=await page.locator('#painting').boundingBox();
    await ref.route('http://reference.test/**',route=>route.request().url().endsWith('.jpg')?
      route.fulfill({contentType:'image/jpeg',path:path.resolve(__dirname,'../dist/assets/victory-boogie-woogie.jpg')}):
      route.fulfill({contentType:'text/html',body:'<!doctype html><body style="margin:0"><img style="display:block;position:absolute;left:'+box.x+'px;top:'+box.y+'px;width:'+box.width+'px" src="/museum.jpg"></body>'}));
    await ref.goto('http://reference.test/');
    await ref.evaluate(()=>document.images[0].decode());
    async function compare(clip,tag){
      await page.bringToFront();
      const actual=PNG.sync.read(await page.screenshot({clip}));
      await ref.bringToFront();
      const desired=PNG.sync.read(await ref.screenshot({clip}));
      assert.equal(actual.width,desired.width);assert.equal(actual.height,desired.height);
      let diff=0;
      for(let i=0;i<actual.data.length;i+=4){
        if(actual.data.readUInt32LE(i)!==desired.data.readUInt32LE(i)) diff++;
      }
      console.log(tag,actual.width,actual.height,'different pixels:',diff);
      assert.equal(diff,0);
    }
    await compare(box,'fit');
    await page.bringToFront();
    await page.click('#enter');await page.waitForSelector('#world');
    await page.click('#switchView');await page.waitForSelector('#painting');await page.mouse.move(0,0);
    await compare(box,'return');
    await page.bringToFront();
    await page.setViewportSize({width:4724,height:4724});await ref.setViewportSize({width:4724,height:4724});
    await ref.evaluate(()=>document.images[0].removeAttribute('style'));
    await page.click('#actual');await page.keyboard.press('h');
    const original=await page.locator('#painting').boundingBox();
    assert.deepEqual(original,{x:0,y:0,width:4724,height:4724});
    await compare(original,'native');
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})
