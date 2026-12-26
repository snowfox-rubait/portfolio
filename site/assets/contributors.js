// Refreshes the contributors section from the canonical contributors.json
// generated daily in the snowfox-rubait profile repo. The static HTML baked
// into index.html is the fallback if this fetch fails for any reason.
(function () {
  var list = document.getElementById("contributors-list");
  var count = document.getElementById("contributors-count");
  if (!list || !count || !window.fetch) return;

  var SOURCE =
    "https://raw.githubusercontent.com/snowfox-rubait/snowfox-rubait/main/contributors.json";
  var LOGIN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

  fetch(SOURCE)
    .then(function (resp) {
      if (!resp.ok) throw new Error(resp.status);
      return resp.json();
    })
    .then(function (data) {
      if (
        !data ||
        typeof data.total_contributors !== "number" ||
        !Array.isArray(data.contributors)
      ) {
        return;
      }
      var frag = document.createDocumentFragment();
      data.contributors.slice(0, 10).forEach(function (c) {
        if (!c || !LOGIN.test(c.login || "")) return;
        if (
          typeof c.avatar_url !== "string" ||
          c.avatar_url.indexOf("https://avatars.githubusercontent.com/") !== 0
        ) {
          return;
        }
        var a = document.createElement("a");
        a.className = "contributor";
        a.href = "https://github.com/" + c.login;
        a.title = c.login + " on GitHub";
        var img = document.createElement("img");
        img.src = c.avatar_url + (c.avatar_url.indexOf("?") >= 0 ? "&" : "?") + "s=144";
        img.alt = "";
        img.width = 72;
        img.height = 72;
        img.loading = "lazy";
        var name = document.createElement("span");
        name.className = "login";
        name.textContent = c.login;
        a.appendChild(img);
        a.appendChild(name);
        frag.appendChild(a);
      });
      if (frag.childNodes.length) {
        list.textContent = "";
        list.appendChild(frag);
        count.textContent = String(data.total_contributors);
      }
    })
    .catch(function () {
      /* keep the baked-in fallback */
    });
})();
