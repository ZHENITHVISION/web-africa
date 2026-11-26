import base64
import io
import os
from PIL import Image, ImageDraw

logo = Image.open('logo-web-africa.png').convert('RGBA')
emblem = logo.crop((10, 10, 530, 200))

# Clean white background from emblem
datas = list(emblem.getdata())
new_data = []
for item in datas:
    if item[0] > 235 and item[1] > 235 and item[2] > 235:
        new_data.append((255, 255, 255, 0))
    else:
        new_data.append(item)
emblem.putdata(new_data)
bbox = emblem.getbbox()
emblem_tight = emblem.crop(bbox)

def make_badge(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    # Circle badge with crisp white background
    draw.ellipse((0, 0, size - 1, size - 1), fill=(255, 255, 255, 255))
    
    # 78% ratio for tight fitting without clipping
    target_w = int(size * 0.78)
    target_h = int(target_w * (emblem_tight.height / emblem_tight.width))
    resized = emblem_tight.resize((target_w, target_h), Image.Resampling.LANCZOS)
    
    offset_x = (size - target_w) // 2
    offset_y = (size - target_h) // 2
    img.paste(resized, (offset_x, offset_y), mask=resized.split()[3])
    return img

sizes = {
    'favicon-16x16.png': 16,
    'favicon-32x32.png': 32,
    'favicon-48x48.png': 48,
    'favicon-96x96.png': 96,
    'favicon-144x144.png': 144,
    'favicon-192x192.png': 192,
    'favicon.png': 192,
    'apple-touch-icon.png': 180,
    'android-chrome-192x192.png': 192,
    'android-chrome-512x512.png': 512,
}

generated = {}
for filename, sz in sizes.items():
    im = make_badge(sz)
    im.save(filename, format='PNG')
    generated[sz] = im
    print(f'Saved {filename} ({sz}x{sz})')

# Create multi-frame favicon.ico with 16, 32, 48
ico_img = generated[48]
ico_img.save('favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48)])
print('Saved favicon.ico with 16, 32, 48 frames')

# Create favicon.svg embedding 192x192 PNG
buf = io.BytesIO()
generated[192].save(buf, format='PNG')
b64_png = base64.b64encode(buf.getvalue()).decode('utf-8')
svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">
  <image width="192" height="192" href="data:image/png;base64,{b64_png}"/>
</svg>
'''
with open('favicon.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content)
print('Saved favicon.svg')
