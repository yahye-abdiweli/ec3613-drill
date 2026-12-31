import base64,os,re
here=os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
r=lambda f:open(f,encoding="utf8").read(); b=lambda f:base64.b64encode(open(f,"rb").read()).decode()
js=r("words.js")+r("data.js").replace('if (typeof module !== "undefined") module.exports = DATA;\n','')+r("pages.js").replace('if (typeof module !== "undefined") module.exports = {PAGES, SPOTS, ODD};\n',"")+r("story.js").replace('if (typeof module !== "undefined") module.exports = {STORY};\n',"")+r("steps.js").replace('if (typeof module !== "undefined") module.exports = {STEPS};\n',"")+r("nums.js").replace('if (typeof module !== "undefined") module.exports = NUMS;\n',"")+r("full.js").replace('if (typeof module !== "undefined") module.exports = {FULL};\n',"")+r("new.js").replace('if (typeof module !== "undefined") module.exports = {NEW};\n',"")+r("app.js").replace("/*TEACH*/",r("teach.js")).replace("/*MARK*/",r("mark.js")).replace("/*LEARN*/",r("learn.js")); assert "</script" not in js
face=f'''@font-face{{font-family:Geist;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,{b("g.woff2")}) format("woff2")}}
@font-face{{font-family:"Chakra Petch";font-weight:600;font-display:swap;src:url(data:font/woff2;base64,{b("c.woff2")}) format("woff2")}}
'''
def page(site):
    head='''<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src 'self' data:; manifest-src 'self'; worker-src 'self'; connect-src 'self' https://fsnyrtqronmxeebecxwa.supabase.co; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png">
''' if site else ''
    tail='''<script>if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js")</script>
''' if site else ''
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>EC3613 daily drill</title>
<meta name="claude:search" content="A daily drill for a university module on the economics of information, in a dark control-room style. A dial shows nine exam blocks and the days left, above a map of 12 topics on three coloured lines. Each block shows a finished exam answer line by line with reasons, then takes lines away until the person writes it from blank. Also has cold exam-style tests, a pass and fail table and a list of exam words in plain English.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#070c12">
{head}<style>
{face}{r("style.css")}</style>
</head>
<body>
<header><a href="#home" aria-label="EC3613 daily drill">EC3613<span> daily drill</span></a><nav aria-label="Main"><a href="#home">Map</a><a href="#progress">Progress</a><a href="#words">Words</a></nav><button id="jumpto" aria-label="Jump to a block, test or word">Jump<kbd>/</kbd></button><a id="chip" class="off" href="#progress"></a></header>
<dialog id="jump" aria-label="Jump to"><input type="text" autocomplete="off" spellcheck="false" placeholder="A block, a test or an exam word" aria-label="Search"><ul></ul></dialog>
<main id="app"><noscript>This page needs JavaScript to run.</noscript></main>
<script>
{js}</script>
{tail}</body>
</html>
'''
open("index.html","w",encoding="utf8").write(page(False)); os.makedirs("site",exist_ok=True); open("site/index.html","w",encoding="utf8").write(page(True))
