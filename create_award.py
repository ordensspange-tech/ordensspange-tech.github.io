import os, csv, re, glob
from collections import defaultdict

# Читаем все CSV из папки data/
rows = []
for fn in glob.glob('data/*.csv'):
    with open(fn, encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            rows.append(row)

if not rows:
    print("В папке data/ нет CSV с наградами")
    exit(0)

by_path = defaultdict(list)
for row in rows:
    by_path[row['path']].append(row)

names = {
    'europe': 'Европа', 'asia': 'Азия', 'africa': 'Африка', 'america': 'Америка', 'oceania': 'Австралия и Океания',
    'france': 'Франция', 'germany': 'Германия', 'baden': 'Баден', 'anhalt': 'Ангальт',
    'bavaria': 'Бавария', 'prussia': 'Пруссия', 'saxony': 'Саксония',
    'brunswick': 'Брауншвейг', 'frankfurt': 'Франкфурт',
    'austria': 'Австрия', 'austria-hungary': 'Австро-Венгрия',
    'russia': 'Россия', 'spain': 'Испания', 'italy': 'Италия',
    'great-britain': 'Великобритания'
}

def make_breadcrumbs(path):
    parts = path.strip('/').split('/')
    depth = len(parts)
    prefix = '../' * depth
    crumbs = [f'<a href="{prefix}index.html">Главная</a>', f'<a href="{prefix}europe.html">Европа</a>']
    for part in parts[1:]:
        label = names.get(part, part.capitalize())
        crumbs.append(f'<span>{label}</span>')
    return ' → '.join(crumbs)

def make_lot_page(gt, gd, gi, title):
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{gt} | {title} | Sammler Awards</title>
<meta name="description" content="{gd}">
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
  p {{ margin-bottom: 14px; font-size: 16px; }}
  .lot-photo {{ width: 100%; margin-bottom: 16px; border-radius: 8px; overflow: hidden; }}
  .lot-photo img {{ width: 100%; height: auto; display: block; }}
  footer {{ background: #2b2b2b; color: #c9c2b5; text-align: center; padding: 20px 16px; font-size: 13px; }}
  @media (max-width: 600px) {{ header .logo {{ font-size: 22px; }} h1 {{ font-size: 20px; }} p {{ font-size: 15px; }} }}
</style>
</head>
<body>
<header>
  <div class="logo">Sammler Awards</div>
  <div class="subtitle">Каталог наград всего мира</div>
</header>
<main>
  <div class="breadcrumbs"><a href="index.html">← К награде «{title}»</a></div>
  <h1>{gt}</h1>
  {f'<div class="lot-photo"><img src="{gi}" alt="{gt}"></div>' if gi else ''}
  <p>{gd}</p>
</main>
<footer><p>Sammler Awards — Каталог наград всего мира</p></footer>
</body>
</html>'''

def make_index_page(title, country, path, image, caption, paras_html, cards_html):
    breadcrumbs = make_breadcrumbs(path)
    if image:
        photo_html = f'<div class="main-photo-box"><img src="{image}" alt="{title}"></div>\n  <div class="photo-caption">{caption}</div>'
    else:
        photo_html = '<div class="main-photo-box"><span>Место для общего фото ордена</span></div>'
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | Sammler Awards</title>
<meta name="description" content="{title} — описание и галерея.">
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
  .main-photo-box {{ width: 100%; aspect-ratio: 4 / 3; background: #ebe5d8; border: 1px dashed #c9bfa8; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #8a7f68; font-size: 14px; margin-bottom: 8px; overflow: hidden; }}
  .main-photo-box img {{ width: 100%; height: 100%; object-fit: contain; display: block; }}
  .photo-caption {{ font-size: 13px; color: #777; margin-bottom: 24px; text-align: center; }}
  .gallery {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 12px; }}
  .gallery-thumb {{ width: 100%; aspect-ratio: 1 / 1; object-fit: cover; border-radius: 6px; border: 1px solid #e0d9cc; display: block; }}
  footer {{ background: #2b2b2b; color: #c9c2b5; text-align: center; padding: 20px 16px; font-size: 13px; }}
  @media (max-width: 600px) {{
    header .logo {{ font-size: 22px; }}
    h1 {{ font-size: 20px; }}
    h2 {{ font-size: 17px; }}
    p {{ font-size: 15px; }}
    .gallery {{ grid-template-columns: repeat(3, 1fr); }}
  }}
</style>
</head>
<body>
<header>
  <div class="logo">Sammler Awards</div>
  <div class="subtitle">Каталог наград всего мира</div>
</header>
<main>
  <div class="breadcrumbs">{breadcrumbs}</div>
  <h1>{title}</h1>
  {photo_html}
  {paras_html}
  <h2>Галерея</h2>
  <div class="gallery">
    {cards_html}
  </div>
</main>
<footer><p>Sammler Awards — Каталог наград всего мира</p></footer>
</body>
</html>'''

for path, group in by_path.items():
    first = group[0]
    country = first['country']
    title = first['title']
    image = first.get('image', '').strip()
    caption = first.get('caption', '').strip()
    text = first.get('text', '')
    paragraphs = [p.strip() for p in text.split('\n\n') if p.strip()]
    if not paragraphs:
        paragraphs = [p.strip() for p in text.split('. ') if p.strip()]
    paras_html = '\n'.join(f'<p>{p}</p>' for p in paragraphs)

    os.makedirs(path, exist_ok=True)

    # Удаляем старые lot-файлы
    for fn in os.listdir(path):
        if re.match(r'lot-\d+\.html$', fn):
            os.remove(os.path.join(path, fn))

    cards_html = ''
    lot_index = 1
    for r in group:
        gt = r.get('gallery_title', '').strip()
        gd = r.get('gallery_desc', '').strip()
        gi = r.get('gallery_image', '').strip()
        if not gt and not gd:
            continue
        lot_file = f'lot-{lot_index}.html'
        with open(os.path.join(path, lot_file), 'w', encoding='utf-8') as f:
            f.write(make_lot_page(gt, gd, gi, title))
        if gi:
            cards_html += f'<a href="{lot_file}"><img src="{gi}" alt="{gt}" class="gallery-thumb"></a>\n    '
        lot_index += 1

    html = make_index_page(title, country, path, image, caption, paras_html, cards_html)
    with open(os.path.join(path, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    print("Готово:", os.path.join(path, 'index.html'))
