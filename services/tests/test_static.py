"""Dependency-free checks for the static enterprise services page."""
from pathlib import Path
from html.parser import HTMLParser
import re
import struct
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.refs, self.views = set(), [], set()
        self.lang = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.lang = a.get('lang')
        if 'id' in a: self.ids.add(a['id'])
        if 'data-view' in a: self.views.add(a['data-view'])
        for key in ('src', 'href'):
            if key in a: self.refs.append(a[key])

class StaticServiceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / 'index.html').read_text(encoding='utf-8')
        cls.page = Page(); cls.page.feed(cls.html)
    def test_traditional_taiwan_document(self):
        self.assertEqual(self.page.lang, 'zh-TW')
        self.assertNotIn('客製', self.html)
        self.assertIn('LIDS 與 Abacus 另可獨立地端部署', self.html)
        self.assertIn('會計／記帳事務所', self.html)
    def test_local_resources_and_anchors(self):
        for ref in self.page.refs:
            if ref.startswith('#'):
                self.assertIn(ref[1:], self.page.ids)
            elif not ref.startswith(('https://', 'http://', 'mailto:')):
                # `watch/` 等目錄連結非檔案，改驗存在性（#67 起既有 is_file 誤判）
                self.assertTrue((ROOT / ref.split('?', 1)[0]).exists(), ref)
        css = (ROOT / 'style.css').read_text()
        for ref in re.findall(r'url\(([^)]+)\)', css):
            self.assertTrue((ROOT / ref.strip('\"\'')).is_file(), ref)
    def test_automatic_layout_without_toolbar(self):
        self.assertEqual(self.page.views, set())
        self.assertNotIn('<button', self.html)
        self.assertNotIn('class="tools"', self.html)
        self.assertNotIn('layout.js', self.html)
        self.assertNotIn('setView', self.html)
        self.assertIn('max-width:899px', (ROOT / 'style.css').read_text())
        self.assertNotIn('<picture', self.html)
        self.assertNotIn('data:image/', self.html)
    def test_png_orientation(self):
        for name, expected in [('overview-desktop.png', (3840, 2160)), ('overview-mobile.png', (2160, 3160))]:
            b = (ROOT / 'assets' / name).read_bytes()
            self.assertEqual(b[:8], b'\x89PNG\r\n\x1a\n')
            self.assertEqual(struct.unpack('>II', b[16:24]), expected)
    def test_editable_sources_retain_all_roles(self):
        for name in ['overview-desktop.svg', 'overview-mobile.svg']:
            tree = ET.parse(ROOT / 'source' / name)
            labels = {e.text for e in tree.iter('{http://www.w3.org/2000/svg}text')}
            self.assertTrue({'帳務', '金流', '認證', '防護', '品管', '智能'}.issubset(labels))
    def test_font_license_and_font(self):
        self.assertIn('OPEN FONT LICENSE', (ROOT / 'assets' / 'OFL.txt').read_text().upper())
        self.assertGreater((ROOT / 'assets' / 'architecture-tc.ttf').stat().st_size, 1024)

if __name__ == '__main__': unittest.main()
