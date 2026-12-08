"""Rebuild the ordered stylesheet. No external build dependencies."""
from pathlib import Path
root=Path(__file__).resolve().parents[1]
names=['style','sections','extras','theme','pages','v8','v9','advent-frames','v10','v11','v12','winter-miniatures','legacy-overrides','responsive','rounded','cards-v15','polish-v16','refinements-v17','refinements-v18','refinements-v19']
(root/'css/site.css').write_text('\n'.join((root/'css'/f'{n}.css').read_text() for n in names))
