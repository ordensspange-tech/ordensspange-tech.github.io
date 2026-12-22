import os, re

with open('new-award.md', encoding='utf-8') as f:
    raw = f.read()

m = re.match(r'^---\n(.*?)\n---\n(.*)$', raw, re.S)
if not m:
    print("Неверный формат new-award.md")
    exit(1)

meta = {}
for line in m.group(1).splitlines():
    if ':' in line:
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip()

body = m.group(2).strip()
path = meta['path'].strip('/')
country = meta['country']
title = meta['title']

os.makedirs(path, exist_ok=True)

paragraphs = [p.strip() for p in body.split('\n\n') if p.strip()]
paras_html = '\n'.join(f'<p>{p}</p>' for p in paragraphs)

html = f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | Sammler Awards</title>
<meta name="description" content="{title} — описание и галерея лотов.">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{ font-family: Georgia, "Times New Roman", serif; line-height: 1.65; color: #222; background: #f7f5f0; }}
  a {{ color: #8b1a1a; text-decoration: none; }}
  header {{ background: #2b2b2b; color: #f7f5f0; padding: 20px 16px; text-align: center; }}
  header .logo {{ font-size: 28px; font-weight: bold; }}
  header .subtitle {{ font-size: 13px; color: #c9c2b5; margin-top: 4px; }}
  main {{ max-width: 820px; margin: 24px auto 48px; padding: 0 16px; }}
  .breadcrumbs {{ font-size: 13px; color: #888; margin-bottom: 16px; }}
  h1 {{ font-size: 24px; margin-bottom: 18px; }}
  h2 {{ font-size: 19px; margin: 32px 0 14px; border-bottom: 2px solid #d9d2c5; padding-bottom: 6px; }}
  p {{ margin-bottom: 14px; font-size: 16px; }}
  footer {{ background: #2b2b2b; color: #c9c2b5; text-align: center; padding: 20px 16px; font-size: 13px; }}
</style>
</head>
<body>
<header>
  <div class="logo">Sammler Awards</div>
  <div class="subtitle">Каталог наград всего мира</div>
</header>
<main>
  <div class="breadcrumbs"><a href="../../index.html">Главная</a> → {country}</div>
  <h1>{title}</h1>
  {paras_html}
  <h2>Галерея лотов с аукционов</h2>
</main>
<footer><p>Sammler Awards — Каталог наград всего мира</p></footer>
</body>
</html>'''

with open(os.path.join(path, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(html)

spisok_path = 'spisok.js'
if os.path.exists(spisok_path):
    with open(spisok_path, encoding='utf-8') as f:
        spisok = f.read()
    entry = f'{{ title: "{title}", url: "{path}/" }}'
    if country in spisok and entry not in spisok:
        spisok = spisok.replace(f'"{country}": [', f'"{country}": [\n    {entry},')
        with open(spisok_path, 'w', encoding='utf-8') as f:
            f.write(spisok)

print("Готово:", os.path.join(path, 'index.html'))
