import sys, os
from playwright.sync_api import sync_playwright
from PIL import Image
SITE = '/home/claude/geometrysupports'
OUT = SITE + '/anchor'
only = sys.argv[1] if len(sys.argv) > 1 else None
CSS = r"""
html,body{margin:0;background:#888}
.ac-page{width:1275px;height:1650px;background:#fff;box-sizing:border-box;padding:56px 62px 50px;position:relative;overflow:hidden;font-family:var(--body),'Lexend','Nunito','DejaVu Sans',sans-serif;color:#1a1a1a}
.ac-pin{transform-origin:top left}
.ac-hd{display:flex;align-items:flex-start;gap:22px;border-bottom:4px solid #1a1a1a;padding-bottom:16px;margin-bottom:22px}
.ac-code{font-family:Anton,sans-serif;font-size:34px;border:4px solid #1a1a1a;border-radius:14px;padding:6px 16px;white-space:nowrap;margin-top:8px}
.ac-ttl{font-family:Anton,sans-serif;font-size:66px;line-height:1.02;text-transform:uppercase;letter-spacing:.5px}
.ac-sub{font-size:24px;color:#555;margin-top:4px}
.ac-box{border:3.5px solid #1a1a1a;border-radius:20px;padding:18px 26px 20px;margin:0 0 20px;flex:1;min-width:0}
.ac-box h2{font-family:Anton,sans-serif;font-size:32px;text-transform:uppercase;margin:0 0 10px;letter-spacing:.3px;font-weight:400}
.ac-row{display:flex;gap:20px}
.ac-box p{font-size:22px;line-height:1.4;margin:6px 0}
.ac-sm{font-size:19px!important;color:#444}
.ac-big{font-size:30px!important}
.ac-m{font-family:'Times New Roman','DejaVu Serif',serif;font-style:italic;font-weight:700}
.ac-bl{color:#1c6fc4;font-weight:700}.ac-rd{color:#c92a2a;font-weight:700}.ac-gr{color:#2b8a3e;font-weight:700}
.ac-steps{counter-reset:s;list-style:none;padding:0;margin:4px 0}
.ac-steps li{counter-increment:s;position:relative;padding-left:52px;font-size:21px;line-height:1.35;margin:0 0 10px;font-weight:600}
.ac-steps li::before{content:counter(s);position:absolute;left:0;top:-2px;width:34px;height:34px;border:3px solid #1a1a1a;border-radius:9px;text-align:center;line-height:32px;font-size:19px;font-weight:800}
.ac-ex{border:3px solid #1a1a1a;border-radius:14px;padding:10px 16px;margin:0 0 12px}
.ac-exl{font-size:16px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#555;margin-bottom:4px}
.ac-ex .ac-m{font-size:23px;line-height:1.35}
.ac-exs{display:flex;gap:16px}.ac-exs .ac-ex{flex:1}
.ac-bx2{display:flex;gap:24px;align-items:center}.ac-bxf{flex:none}.ac-bxt{flex:1}
.ac-fig svg{width:100%;height:auto;display:block}.ac-fig{width:260px}
.ac-tip{position:absolute;left:62px;right:62px;bottom:46px;border:3px dashed #1a1a1a;border-radius:18px;padding:16px 24px;display:flex;gap:22px;align-items:center}
.ac-tip b{font-family:Anton,sans-serif;font-size:30px;color:#c92a2a;font-weight:400;white-space:nowrap}.ac-tip span{font-size:21px;line-height:1.35}
table.ac-t{width:100%;border-collapse:collapse;font-size:20px}
table.ac-t th{background:#1a1a1a;color:#fff;font-size:16px;text-transform:uppercase;letter-spacing:.05em;padding:8px 10px;text-align:left}
table.ac-t td{border-bottom:2px solid #ddd;padding:8px 10px;vertical-align:middle;line-height:1.3}
table.ac-t td .ac-fig{width:150px}
.ac-four,.ac-three{display:flex;gap:18px;justify-content:space-around;text-align:center}
.ac-four>div,.ac-three>div{flex:1;display:flex;flex-direction:column;align-items:center;font-size:20px}.ac-four b,.ac-three b{font-size:24px}.ac-four span,.ac-three span{color:#555}
.ac-four .ac-fig,.ac-three .ac-fig{width:100%}
.ac-ov{text-decoration:overline}
.ac-ar1,.ac-ar2{position:relative;display:inline-block;padding-top:14px}
.ac-ar2::before{content:'⟷';position:absolute;top:-6px;left:0;right:0;text-align:center;font-style:normal;font-size:22px}
.ac-ar1::before{content:'⟶';position:absolute;top:-6px;left:0;right:0;text-align:center;font-style:normal;font-size:22px}
"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = b.new_page(viewport={'width': 1275, 'height': 1650})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + SITE + '/index.html#tools'); pg.wait_for_timeout(600)
    pg.add_script_tag(path='/home/claude/anchorgen/charts.js')
    charts = pg.evaluate("CHARTS.map(c=>({unit:c.unit,id:c.id,code:c.code,title:c.title}))")
    pg.evaluate("css=>{document.body.innerHTML='';document.body.className='';const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}", CSS)
    report = []
    for c in charts:
        if only and not c['id'].startswith(only): continue
        pg.evaluate("""id=>{const c=CHARTS.find(x=>x.id===id);document.body.innerHTML=`<div class="ac-page"><div class="ac-pin"><div class="ac-hd"><div class="ac-code">${c.code}</div><div><div class="ac-ttl">${c.title}</div><div class="ac-sub">${c.sub}</div></div></div>${c.body}</div></div>`;
          const pin=document.querySelector('.ac-pin'),tip=document.querySelector('.ac-tip');const page=document.querySelector('.ac-page');
          if(tip){page.appendChild(tip);}
          const avail=1650-56-(tip?tip.offsetHeight+46+24:50);const fit=z=>{pin.style.transform=`scale(${z})`;pin.style.width=(100/z)+'%';return pin.scrollHeight*z<=avail;};let lo=.55,hi=1.6;if(fit(hi))lo=hi;else for(let i=0;i<14;i++){const mid=(lo+hi)/2;if(fit(mid))lo=mid;else hi=mid;}fit(lo);window._z=lo;}""", c['id'])
        pg.wait_for_timeout(120)
        z = pg.evaluate("_z")
        report.append((c['id'], round(z, 2)))
        f = f"{OUT}/{c['id']}.jpg"
        pg.locator('.ac-page').screenshot(path='/tmp/_c.png')
        Image.open('/tmp/_c.png').convert('RGB').save(f, quality=86)
    print(report); print('errors', errs[:3])
