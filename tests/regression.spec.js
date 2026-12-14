import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes=['/','/work/','/about/','/cv/','/contact/','/feedback/','/privacy/','/how-this-was-built/','/design-system/',...['fraud-reporting','capita','i-exchange','matalan','cassi','community','digital-adoption','debt-advice'].map(x=>'/case-studies/'+x+'/')];
for(const route of routes){
 for(const width of [375,768,1440,1600])test(route+' layout '+width,async({page})=>{
  await page.setViewportSize({width,height:900});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  expect((await page.goto(route)).ok()).toBeTruthy();
  await page.locator('img').evaluateAll(imgs=>imgs.forEach(i=>i.loading='eager'));
  await page.waitForFunction(()=>Array.from(document.images).filter(i=>i.getAttribute('src')).every(i=>i.complete));
  const issues=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,broken:Array.from(document.images).filter(i=>i.getAttribute('src')&&!i.naturalWidth).map(i=>i.src)}));
  expect(issues).toEqual({overflow:false,broken:[]});expect(errors).toEqual([]);
 });
 test(route+' accessibility',async({page})=>{
  await page.setViewportSize({width:375,height:900});await page.goto(route);
  const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  expect(results.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))).toEqual([]);
 });
}
test('contact journey',async({page})=>{await page.goto('/');await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Get in touch'}).press('Enter');await expect(page.getByRole('heading',{name:'Get in touch',exact:true})).toBeVisible();await expect(page.getByRole('link',{name:'Connect with me on LinkedIn'})).toHaveAttribute('href',/linkedin\.com/);});
test('feedback submits role and handles success and failure (mocked API)',async({page})=>{
 await page.goto('/feedback/');let payload;await page.route('**/api/feedback',async route=>{payload=route.request().postDataJSON();await route.fulfill({status:201,body:'{"ok":true}',contentType:'application/json'});});
 await page.getByRole('radio',{name:'Hiring manager',exact:true}).check();await page.getByRole('radio',{name:'Yes',exact:true}).nth(0).check();await page.getByRole('radio',{name:'Yes',exact:true}).nth(1).check();await page.getByRole('button',{name:'Send feedback'}).click();await expect(page.getByRole('status')).toContainText('saved');expect(payload.respondentRole).toBe('hiring-manager');
 await page.unroute('**/api/feedback');await page.route('**/api/feedback',r=>r.fulfill({status:503}));await page.getByRole('radio',{name:'Other',exact:true}).check();await page.getByRole('radio',{name:'Yes',exact:true}).nth(0).check();await page.getByRole('radio',{name:'Yes',exact:true}).nth(1).check();await page.getByRole('button',{name:'Send feedback'}).click();await expect(page.getByRole('status')).toContainText('could not be saved');await expect(page.getByRole('radio',{name:'Other',exact:true})).toBeChecked();
});
test('case evidence keyboard dialog',async({page})=>{await page.goto('/case-studies/i-exchange/');const button=page.getByRole('button',{name:/Enlarge image/}).first();await button.focus();await page.keyboard.press('Enter');await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();await expect(button).toBeFocused();});

for(const slug of ['fraud-reporting','capita','i-exchange','matalan','cassi','community','digital-adoption','debt-advice']) test(slug+' related case studies footer',async({page})=>{
 await page.goto('/case-studies/'+slug+'/');
 const learnings=['capita','matalan','digital-adoption','debt-advice'];const cases=['fraud-reporting','i-exchange','cassi','community'];const isLearning=learnings.includes(slug);
 const related=page.getByRole('region',{name:isLearning?'More learnings':'More case studies'});
 await expect(related).toBeVisible();
 await expect(related.locator('.next-work__card')).toHaveCount(3);
 expect(await related.locator('.next-work__card a').evaluateAll(links=>links.map(a=>a.getAttribute('href').replace(/\/$/,'')))).not.toContain('/case-studies/'+slug);
 await expect(page.locator('main > section').last()).toHaveClass('case-next-action');
 await expect(page.locator('.next-work + .case-next-action')).toHaveCount(1);
 const expectedGroup=isLearning?learnings:cases;
 expect((await related.locator('.next-work__card a').evaluateAll(links=>links.map(a=>a.getAttribute('href').split('/').filter(Boolean).pop()))).sort()).toEqual(expectedGroup.filter(x=>x!==slug).sort());
 await expect(page.locator('.cs-hero a')).toHaveAttribute('href',isLearning?'/work#learnings':'/work#case-studies');
});

test('case study sequential navigation and touch gestures',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const page=await context.newPage();
 await page.goto('/case-studies/capita/');
 const nav=page.locator('[data-case-swipe]');
 await expect(nav).toBeHidden();
 await expect(nav).toHaveAttribute('data-previous','/case-studies/digital-adoption');
 await expect(nav).toHaveAttribute('data-next','/case-studies/debt-advice');
 const swipe=async(dx,dy,x=195)=>page.locator('.cs-hero__lede').evaluate((el,{dx,dy,x})=>{
  const start=new Touch({identifier:1,target:el,clientX:x,clientY:200});
  const end=new Touch({identifier:1,target:el,clientX:x+dx,clientY:200+dy});
  el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[start],changedTouches:[start]}));
  el.dispatchEvent(new TouchEvent('touchmove',{bubbles:true,touches:[end],changedTouches:[end]}));
  el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[end]}));
 },{dx,dy,x});
 await swipe(-20,140); await expect(page).toHaveURL(/capita/);
 await swipe(150,0,10); await expect(page).toHaveURL(/capita/);
 await swipe(-140,10); await expect(page).toHaveURL(/debt-advice/);
 await swipe(140,10); await expect(page).toHaveURL(/capita/);
 await page.goto('/case-studies/fraud-reporting/');await expect(page.locator('[data-case-swipe]')).toHaveAttribute('data-previous','/case-studies/community');
 await swipe(140,10);await expect(page).toHaveURL(/community/);
 await expect(page.locator('[data-case-swipe]')).toHaveAttribute('data-next','/case-studies/fraud-reporting');
 await swipe(-140,10);await expect(page).toHaveURL(/fraud-reporting/);
 await context.close();
});

test('swipe hint appears at top on mobile touch only',async({browser,page})=>{
 await page.goto('/case-studies/capita/');
 await expect(page.locator('.cs-hero .cs-swipe-hint')).toBeHidden();
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 try {const mobile=await context.newPage();await mobile.goto('/case-studies/capita/');await expect(mobile.locator('.cs-hero .cs-swipe-hint')).toBeVisible();} finally {await context.close();}
});

test('contact form handles success and failure without losing input',async({page})=>{
 await page.goto('/contact/');
 const form=page.locator('#contact-form');
 await form.getByLabel('Your name').fill('Test visitor');
 await form.getByLabel('Your email address').fill('visitor@example.com');
 await form.getByLabel('Your message').fill('Test message');
 await page.route('https://api.web3forms.com/submit',route=>route.fulfill({status:503,contentType:'application/json',body:'{"error":"Unavailable"}'}));
 await form.getByRole('button',{name:'Send message'}).click();
 await expect(form.getByRole('status')).toContainText('could not be sent');
 await expect(form.getByLabel('Your message')).toHaveValue('Test message');
 await page.unroute('https://api.web3forms.com/submit');
 await page.route('https://api.web3forms.com/submit',route=>route.fulfill({status:201,contentType:'application/json',body:'{"success":true}'}));
 await form.getByRole('button',{name:'Send message'}).click();
 await expect(form.getByRole('status')).toContainText('has been sent');
 await expect(form.getByLabel('Your message')).toHaveValue('');
});

 test('debt advice challenge is clearly labelled and linked',async({page})=>{await page.goto('/');await expect(page.locator('.case-card').filter({hasText:'When organisational boundaries become customer problems'})).toContainText('Independent design challenge');await page.goto('/case-studies/debt-advice/');await expect(page.locator('.cs-summary')).toContainText('For this independent design challenge');await expect(page.locator('.cs-summary')).toContainText('I recommended a more continuous service');await expect(page.locator('.case-study')).toContainText('responsibility passed from marketing to the advice team');await expect(page.locator('.confidentiality-note')).toHaveCount(0);await expect(page.locator('footer a[href="/case-studies/debt-advice"]')).toHaveCount(1);});



test('debt advice readable screenshots and isolated image viewer',async({page})=>{await page.goto('/case-studies/debt-advice/');const groups=page.locator('[data-evidence-group]');await expect(groups).toHaveCount(2);for(const group of await groups.all()){await expect(group.locator('figure img')).toHaveCount(6);const img=group.locator('figure img').first();await img.scrollIntoViewIfNeeded();await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(el=>el.naturalWidth)).toBeGreaterThan(0);}const button=groups.first().getByRole('button',{name:/Enlarge image/}).first();const original=await button.locator('img').getAttribute('src');await button.focus();await button.press('Enter');const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();await expect(dialog.locator('img')).toHaveAttribute('src',new RegExp(original.replace(/^\//,'' )+'$'));await expect.poll(()=>dialog.locator('img').evaluate(el=>el.naturalWidth)).toBeGreaterThan(0);await expect(dialog.getByRole('button')).toHaveCount(1);await page.keyboard.press('Equal');await expect(dialog.locator('.case-image-dialog__viewport')).toHaveAttribute('data-zoomed','true');await page.keyboard.press('0');await expect(dialog.locator('.case-image-dialog__viewport')).toHaveAttribute('data-zoomed','false');await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(button).toBeFocused();await expect(page.locator('.case-image-zoom__label')).toHaveCount(0);await expect(page.locator('.service-blueprint')).toHaveCount(0);});

test('mobile evidence opens a solid full viewport viewer',async({browser})=>{const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});try{const page=await context.newPage();await page.goto('/case-studies/debt-advice/');const trigger=page.getByRole('button',{name:/Enlarge image/}).first();await trigger.click();const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();await expect(dialog).toHaveCSS('background-color','rgb(16, 24, 32)');await expect(dialog.getByText('Pinch to zoom',{exact:true})).toBeVisible();const dimensions=await dialog.evaluate(el=>({width:el.clientWidth,height:el.clientHeight,viewportWidth:innerWidth,viewportHeight:innerHeight}));expect(Math.abs(dimensions.width-dimensions.viewportWidth)).toBeLessThanOrEqual(2);expect(Math.abs(dimensions.height-dimensions.viewportHeight)).toBeLessThanOrEqual(2);await dialog.getByRole('button',{name:'Close enlarged image'}).click();await expect(dialog).not.toBeVisible();await expect(trigger).toBeFocused();}finally{await context.close();}});

test('debt advice original persona portraits on light cards',async({page})=>{await page.goto('/case-studies/debt-advice/');const cards=page.locator('.debt-personas > section');await expect(cards).toHaveCount(3);for(const card of await cards.all()){await expect(card.locator('.debt-persona-header')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');const img=card.locator('img.debt-persona-avatar');await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(el=>el.naturalWidth)).toBe(112);}});

test('homepage features the first three entries of each work category',async({page})=>{await page.goto('/');const home=await page.locator('.case-card__title-link').evaluateAll(links=>links.map(link=>link.getAttribute('href')));await page.goto('/work/');const work=await page.locator('.case-card__title-link').evaluateAll(links=>links.map(link=>link.getAttribute('href')));expect(work).toEqual(['i-exchange','fraud-reporting','cassi','community','matalan','debt-advice','digital-adoption','capita'].map(x=>'/case-studies/'+x));expect(home).toEqual([...work.slice(0,3),...work.slice(4,7)]);});

test('decorative case study illustrations do not open an image viewer',async({page})=>{await page.goto('/case-studies/cassi/');await expect(page.locator('.image-block--decorative .case-image-zoom,.image-block--decorative-wide .case-image-zoom')).toHaveCount(0);await expect(page.locator('.comparison-pair .case-image-zoom').first()).toBeVisible();});
test('desktop viewer keeps wheel scrolling distinct from zoom',async({page})=>{await page.goto('/case-studies/debt-advice/');await page.getByRole('button',{name:/Enlarge image/}).first().click();const view=page.locator('.case-image-dialog__viewport');await expect(view).toHaveAttribute('data-zoomed','false');await view.dispatchEvent('wheel',{deltaY:-100});await expect(view).toHaveAttribute('data-zoomed','false');await view.dispatchEvent('wheel',{deltaY:-100,ctrlKey:true});await expect(view).toHaveAttribute('data-zoomed','true');await page.keyboard.press('0');await expect(view).toHaveAttribute('data-zoomed','false');});

test('i-Exchange original design iterations and comparisons are visible without accordions',async({page})=>{await page.goto('/case-studies/i-exchange/');await expect(page.locator('.ie-iteration-pair')).toHaveCount(2);await expect(page.locator('.ie-iteration-pair figure img')).toHaveCount(4);await expect(page.locator('.ie-comparison .comparison-pair figure img')).toHaveCount(4);await expect(page.locator('.case-study details')).toHaveCount(0);for(const img of await page.locator('.ie-iteration-pair figure img').all()){await img.scrollIntoViewIfNeeded();await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(el=>el.naturalWidth)).toBeGreaterThan(0);}});

test('i-Exchange distinguishes controlled search testing from estimated waiting time savings',async({page})=>{await page.goto('/case-studies/i-exchange/');const summary=page.locator('.cs-summary');await expect(summary.locator('.ie-summary-problems li')).toHaveCount(2);await expect(summary).toContainText('53% to 70%');await expect(summary).toContainText('search volumes halved whilst the number of unique users remained stable');await expect(summary).toContainText('retrospectively estimate');await expect(summary).toContainText('450 hours');await expect(page.locator('.case-study')).toContainText('11.7 percentage point increase');await expect(page.locator('.case-study')).not.toContainText('120 hours');await expect(page.locator('.case-study')).not.toContainText('NPS increased by 11.7%');});
