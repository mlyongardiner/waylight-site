(function () {
  // The handle travels in the fragment, which browsers never send to this website. Only a handle
  // Waylight itself would accept is used; anything else is ignored.
  var handle = location.hash.slice(1).toLowerCase();
  var good = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(handle) && handle.length >= 3 && handle.length <= 30;
  // Waylight 1.9 knows this page only by the app's own scheme, so the button and the banner use that,
  // never this page's web address.
  var link = "waylight://creator/" + handle;

  // Safari's own banner: Open if Waylight is installed, and the App Store if not.
  var banner = document.createElement("meta");
  banner.name = "apple-itunes-app";
  banner.content = "app-id=6849316032" + (good ? ", app-argument=" + link : "");
  document.head.appendChild(banner);

  document.addEventListener("DOMContentLoaded", function () {
    if (good) {
      var open = document.getElementById("open");
      open.href = link;
      open.hidden = false;
    } else {
      document.getElementById("broken").hidden = false;
    }
    // Browsers inside other apps, such as Instagram and TikTok, can stop either button from working.
    // On iPhone and iPad they leave "Safari" out of their name, or add the app's own.
    var agent = navigator.userAgent;
    if (/Instagram|FBAN|FBAV|Barcelona|TikTok|musical_ly|Bytedance|Snapchat|Pinterest|LinkedInApp/i.test(agent)
        || (/iPhone|iPad|iPod/.test(agent) && !/Safari\//.test(agent))) {
      var inside = document.getElementById("inside");
      // TikTok has no menu for opening the page in Safari.
      if (/TikTok|musical_ly|Bytedance/i.test(agent)) {
        inside.textContent = "If a button does nothing, go back, copy the link and open it in Safari.";
      }
      inside.hidden = false;
    }
  });
  // Another link tapped while this page is open changes only the part after #.
  window.addEventListener("hashchange", function () { location.reload(); });
})();
