#!/usr/bin/env python3
"""Fetch stock IBM Plex Sans (OFL, Google Fonts) into the package.

    python3 build/type.py

A Next.js app loads Plex through next/font/google (type/fonts.ts) and needs none of these files.
They are for pages without Next.js and for tools that need a font file:
  type/fonts/ibm-plex-sans-var-latin.woff2   variable, Latin, for type/fonts.css (guidelines, reference pages)
  social/fonts/IBMPlexSans-{Regular,Medium,SemiBold}.ttf   static, for tools that need TTF (lockup outlines)
                                                          and for outlining the product-lockup descriptors
Plex Mono woff2 in type/fonts/ are unmodified IBM files kept from earlier versions. No Plex Serif (v1.2).
"""
import os, re, shutil, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); HO = os.path.dirname(HERE)
API = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:'
WOFF2_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'


def css(query, ua=None):
    req = urllib.request.Request(API + query, headers={'User-Agent': ua} if ua else {})
    return urllib.request.urlopen(req).read().decode()


def get(url, out):
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with urllib.request.urlopen(url) as r, open(out, 'wb') as f: shutil.copyfileobj(r, f)
    print(os.path.relpath(out, HO), os.path.getsize(out), 'bytes')


latin = css('wdth,wght@85..100,100..700&display=swap', WOFF2_UA).split('/* latin */')[1]
get(re.search(r'url\((https://[^)]+\.woff2)\)', latin).group(1), os.path.join(HO, 'type/fonts/ibm-plex-sans-var-latin.woff2'))
ttf = css('wght@400;500;600', 'curl/8.5.0')   # a plain UA: Google serves static TTF
for w, name in [('400', 'Regular'), ('500', 'Medium'), ('600', 'SemiBold')]:
    block = re.search(r'font-weight: %s;[^}]*?src: url\((https://[^)]+\.ttf)\)' % w, ttf).group(1)
    get(block, os.path.join(HO, f'social/fonts/IBMPlexSans-{name}.ttf'))
shutil.copy(os.path.join(HO, 'type/fonts/OFL-IBM-Plex.txt'), os.path.join(HO, 'social/fonts/OFL-IBM-Plex.txt'))
