(function () {
  "use strict";

  var article = document.getElementById("text");
  if (!article) return;

  // 1. Mark up "INTERVIEWER:" / "MCCARTHY:" style speaker labels inside extracts.
  article.querySelectorAll("blockquote p").forEach(function (p) {
    var first = p.firstChild;
    if (!first || first.nodeType !== Node.TEXT_NODE) return;
    var m = first.nodeValue.match(/^([A-Z][A-Z' .]{2,}):\s*/);
    if (!m) return;
    var span = document.createElement("span");
    span.className = "speaker";
    span.textContent = m[1];
    first.nodeValue = first.nodeValue.slice(m[0].length);
    p.insertBefore(span, first);
  });

  // 2. Set page citations — (P. 119), (Pp. 383-384) — in the utility face.
  article.querySelectorAll("p").forEach(function (p) {
    if (p.querySelector(".cite")) return;
    p.childNodes.forEach && Array.prototype.slice.call(p.childNodes).forEach(function (node) {
      if (node.nodeType !== Node.TEXT_NODE) return;
      if (!/\((Pp?\.)\s*[\d–\-]+\)/.test(node.nodeValue)) return;
      var frag = document.createDocumentFragment();
      var rest = node.nodeValue;
      var re = /\((Pp?\.)\s*[\d–\-]+\)/g;
      var last = 0, match;
      while ((match = re.exec(rest)) !== null) {
        frag.appendChild(document.createTextNode(rest.slice(last, match.index)));
        var span = document.createElement("span");
        span.className = "cite";
        span.textContent = match[0];
        frag.appendChild(span);
        last = match.index + match[0].length;
      }
      frag.appendChild(document.createTextNode(rest.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  });

  // 3. Build an index of every linked authority record in the text.
  var seen = new Map();
  article.querySelectorAll('a[href*="viaf.org"], a[href*="wikidata.org"]').forEach(function (a) {
    var href = a.getAttribute("href");
    var label = a.textContent.trim();
    if (!seen.has(href)) {
      seen.set(href, { label: label, href: href });
    } else if (label.length > seen.get(href).label.length) {
      seen.get(href).label = label;
    }
    a.setAttribute("title", "Authority record: " + href);
  });

  if (!seen.size) return;

  function sortKey(label) {
    var parts = label.replace(/^(The|A|An)\s+/i, "").split(/\s+/);
    return (parts.length > 1 ? parts[parts.length - 1] + " " + parts[0] : label).toLowerCase();
  }

  var entries = Array.prototype.slice.call(seen.values()).sort(function (x, y) {
    return sortKey(x.label).localeCompare(sortKey(y.label));
  });

  var list = document.getElementById("entity-index-list");
  entries.forEach(function (e) {
    var source = e.href.indexOf("viaf.org") > -1 ? "VIAF" : "Wikidata";
    var id = e.href.split("/").pop();
    var div = document.createElement("div");
    div.className = "entity";
    var a = document.createElement("a");
    a.href = e.href;
    a.textContent = e.label;
    a.rel = "noopener";
    var src = document.createElement("span");
    src.className = "src";
    src.textContent = source + " " + id;
    div.appendChild(a);
    div.appendChild(src);
    list.appendChild(div);
  });

  document.getElementById("entity-index").hidden = false;
})();
