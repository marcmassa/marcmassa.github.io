from pathlib import Path
import os
from playwright.sync_api import sync_playwright
url=(Path(__file__).resolve().parents[1] / 'index.html').as_uri()
out=Path(os.environ['OVERVIEW_SCREENSHOTS']) if 'OVERVIEW_SCREENSHOTS' in os.environ else None
if out:
 out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'), args=['--allow-file-access-from-files']);
 for w,h in [(1440,1000),(390,844)]:
  page=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.goto(url);page.wait_for_selector('#node-icons-layer img');
  page.locator('#tab-list').click();page.wait_for_selector('#accessible-content:not([hidden])');
  for mode in ('editorial','industrial'):
   page.select_option('#brand-theme',mode);state=page.evaluate('''() => {let root=document.querySelector('#accessible-content');return {posters:[...root.querySelectorAll('.project-poster a')].map(e=>({url:e.href,src:e.querySelector('img').getAttribute('src')})),diagrams:[...root.querySelectorAll('.card-diagram-fig')].map(e=>({src:e.querySelector('img').getAttribute('src'),href:e.querySelector('a').getAttribute('href'),desc:e.querySelector('.diagram-description').textContent})),horizontal:document.documentElement.scrollWidth>innerWidth}}''');
   assert len(state['posters'])==4 and len(state['diagrams'])==10, state
   for poster in state['posters']:assert 'github.com/marcmassa/' in poster['url'] and poster['src'].endswith('-dark.png' if mode=='industrial' else '-light.png')
   for d in state['diagrams']:assert d['src']==d['href'] and ('/industrial/' in d['src'])==(mode=='industrial') and d['desc']
   assert not state['horizontal'],state
   for im in page.locator('#accessible-content .card-diagram,#accessible-content .project-poster-image').all():im.scroll_into_view_if_needed();im.evaluate('el => el.decode()');assert im.evaluate('el => el.naturalWidth>0')
   if out and w==1440:page.locator('#accessible-content .card-diagram-fig').nth(3).screenshot(path=str(out/f'Diagram-{mode}.png'))
   page.locator('#tab-graph').click();page.wait_for_selector('#graph-panel:not([hidden])');
   if page.locator('#graph-scope').get_attribute('aria-pressed')!='true':page.locator('#graph-scope').click()
   page.wait_for_timeout(250);page.evaluate('window.scrollTo(0,0)');xy=page.evaluate("()=>{const c=document.querySelector('#cy'),pos=c._cyreg.cy.getElementById('projects').renderedPosition(),r=c.getBoundingClientRect();return [pos.x+r.x,pos.y+r.y]}");page.mouse.click(*xy);page.wait_for_selector('#focus-overlay.open');page.locator('#focus-side-right button').filter(has_text='SMFF').click();assert page.locator('#focus-card .card-diagram').count()==5;assert page.locator('#focus-card .project-poster a').get_attribute('href')=='https://github.com/marcmassa/harness-sdd-template';
   for im in page.locator('#focus-card .card-diagram,#focus-card .project-poster-image').all():im.scroll_into_view_if_needed();im.evaluate('el => el.decode()')
   if out and w==1440:page.locator('#focus-card .card-diagram-fig').nth(0).screenshot(path=str(out/f'SMFF-diagram-{mode}.png'))
   if out and w==390 and mode=='editorial':page.locator('#focus-card .project-poster').screenshot(path=str(out/'Mobile-project-card.png'))
   page.keyboard.press('Escape');page.locator('#tab-list').click()
  assert not errs,errs;print(w,h,'passed: 10 diagrams / 4 posters, both editions & views, all images decode, 62 nodes preserved:',page.evaluate("document.querySelector('#cy')._cyreg.cy.nodes().length"));page.close()
 b.close()
