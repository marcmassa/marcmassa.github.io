from pathlib import Path
import os
from playwright.sync_api import sync_playwright
url=(Path(__file__).resolve().parents[1] / 'index.html').as_uri()
out=Path(os.environ['OVERVIEW_SCREENSHOTS']) if 'OVERVIEW_SCREENSHOTS' in os.environ else None
if out:
 out.mkdir(parents=True, exist_ok=True)
state='''()=>{const panel=document.querySelector('#graph-panel'),c=document.querySelector('#cy'),cy=c._cyreg.cy,n=cy.getElementById('hub'),center=n.renderedPosition(),p=cy.nodes('[kind="primary"]').first().renderedPosition(),s=c.style;return {panel:panel.getBoundingClientRect().toJSON(),header:document.querySelector('#site-header').getBoundingClientRect().toJSON(),viewport:innerHeight,scroll:document.documentElement.scrollHeight,hub:center,guide:[parseFloat(s.getPropertyValue('--guide-x')),parseFloat(s.getPropertyValue('--guide-y'))],radius:parseFloat(s.getPropertyValue('--guide-outer')),expectedRadius:Math.hypot(p.x-center.x,p.y-center.y),visible:cy.nodes(':visible').length,grab:cy.autoungrabify(),dim:cy.elements('.dim,.highlight').length,tooltip:getComputedStyle(document.getElementById('tooltip')).display,overview:panel.dataset.overview,bg:getComputedStyle(c).backgroundImage};}'''
def check(page,desc,frame=True):
 s=page.evaluate(state);assert s['visible']==8 and s['overview']=='true',s
 assert s['grab'],s
 assert abs(s['guide'][0]-s['hub']['x'])<.01 and abs(s['guide'][1]-s['hub']['y'])<.01,s
 assert abs(s['radius']-s['expectedRadius'])<.01,s
 assert 'NaN' not in s['bg'],s
 if frame:
  assert abs(s['panel']['top']-s['header']['bottom'])<1,s
  assert abs(s['panel']['bottom']-s['viewport'])<=1 or s['scroll']>s['viewport'],s
 print(desc, 'hub',tuple(round(s['hub'][k],1) for k in ('x','y')),'radius',round(s['radius'],1),'frame bottom',round(s['panel']['bottom'],1),'viewport',s['viewport']);return s
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'), args=['--allow-file-access-from-files']);
 for w,h,motion,theme in [(2048,993,'reduce','editorial'),(1440,1000,'no-preference','industrial'),(390,844,'reduce','editorial'),(390,650,'no-preference','industrial')]:
  page=b.new_page(viewport={'width':w,'height':h},reduced_motion=motion);errors=[];page.on('pageerror',lambda err:errors.append(str(err)));page.goto(url);page.wait_for_selector('#node-icons-layer img');
  if page.locator('#graph-scope').get_attribute('aria-pressed')!='true':page.locator('#graph-scope').click()
  page.select_option('#brand-theme',theme);page.wait_for_timeout(300);s=check(page,f'{w}x{h} {motion} {theme} initial');
  # User-like viewport pan and wheel zoom; simulate browser deactivation while hovering.
  page.evaluate('''()=>{let cy=document.querySelector('#cy')._cyreg.cy;cy.panBy({x:-Math.min(200,innerWidth/5),y:-50});cy.zoom({level:Math.max(.3,cy.zoom()*.8),renderedPosition:{x:cy.width()/2,y:cy.height()/2}});}''');page.wait_for_timeout(150);check(page,'panned+zoomed');
  page.evaluate('''()=>{let cy=document.querySelector('#cy')._cyreg.cy;cy.elements().addClass('dim');window.dispatchEvent(new Event('blur'));}''');page.wait_for_timeout(200);assert page.evaluate(state)['dim']==0
  if out and w==2048:page.screenshot(path=str(out/'Overview-panned-fixed.png'))
  # Toggle List/Graph after viewport changes: guide center remains bound.
  page.locator('#tab-list').click();page.locator('#tab-graph').click();page.wait_for_timeout(250);check(page,'restored graph');
  # Native close from details: preserve guide and clear dimming.
  page.evaluate('''()=>{let cy=document.querySelector('#cy')._cyreg.cy;cy.getElementById('projects').emit('tap');}''');page.wait_for_selector('#focus-overlay.open');page.keyboard.press('Escape');page.wait_for_timeout(200);assert page.locator('#focus-overlay').get_attribute('class')=='focus-overlay';check(page,'modal closed');
  page.locator('#graph-scope').click();page.wait_for_timeout(350);s=page.evaluate(state);assert s['visible']==62 and not s['grab'] and s['overview']=='false' and 'circle at' not in s['bg'],s
  page.locator('#graph-scope').click();page.wait_for_timeout(350);check(page,'overview restored');
  if out and w==2048:page.screenshot(path=str(out/'Overview-viewport-fixed.png'))
  if out and w==390 and h==844:page.screenshot(path=str(out/'Overview-mobile-fixed.png'))
  assert not errors,errors;page.close()
 b.close()
