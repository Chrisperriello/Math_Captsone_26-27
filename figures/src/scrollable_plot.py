"""Display a Matplotlib figure in a local, scrollable browser window."""

from html import escape
from io import StringIO
from pathlib import Path
import tempfile
import webbrowser

from matplotlib.figure import Figure


def show_scrollable(fig: Figure, title: str) -> Path:
    """Export a self-contained SVG viewer and open it in the default browser."""
    svg_buffer = StringIO()
    fig.savefig(svg_buffer, format="svg")
    svg = svg_buffer.getvalue()
    svg = svg[svg.index("<svg"):]
    width, height = fig.get_size_inches() * 96
    page = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; height: 100vh; display: flex; flex-direction: column;
       font: 15px system-ui, sans-serif; color: #222; background: #eee; }
header { padding: 12px 18px; background: white; border-bottom: 1px solid #ccc;
         display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
h1 { margin: 0; font-size: 18px; }
label { display: flex; align-items: center; gap: 8px; }
main { flex: 1; min-height: 0; overflow: auto; padding: 16px; }
#plot { background: white; }
#plot svg { display: block; width: 100%; height: 100%; }
button { padding: 5px 10px; cursor: pointer; }
</style>
</head>
<body>
<header>
<h1>__TITLE__</h1>
<label>Zoom <input id="zoom" type="range" min="50" max="200" value="100" step="10">
<output id="level">100%</output></label>
<button id="reset" type="button">Reset view</button>
<span>Scroll to see all panels. Shift + scroll moves sideways.</span>
</header>
<main tabindex="0" aria-label="Scrollable plots">
<div id="plot">__SVG__</div>
</main>
<script>
const plot = document.getElementById('plot');
const zoom = document.getElementById('zoom');
const level = document.getElementById('level');
function resize() {
  const scale = Number(zoom.value) / 100;
  plot.style.width = (__WIDTH__ * scale) + 'px';
  plot.style.height = (__HEIGHT__ * scale) + 'px';
  level.value = zoom.value + '%';
}
zoom.addEventListener('input', resize);
document.getElementById('reset').addEventListener('click', () => {
  zoom.value = 100;
  resize();
  document.querySelector('main').scrollTo(0, 0);
});
resize();
</script>
</body>
</html>
"""
    page = (page.replace("__TITLE__", escape(title))
            .replace("__WIDTH__", str(width))
            .replace("__HEIGHT__", str(height))
            .replace("__SVG__", svg))
    path = Path(tempfile.mkdtemp(prefix="math-plots-")) / "plots.html"
    path.write_text(page, encoding="utf-8")
    webbrowser.open(path.as_uri())
    print(f"Scrollable plots: {path}")
    return path
