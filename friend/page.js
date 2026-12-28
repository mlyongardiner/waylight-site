(function () {
  // The iCloud share link travels in the fragment, which browsers never send to this website.
  // Only an https://www.icloud.com/share/... link is used; anything else is ignored. A one-time
  // link may carry a query and fragment of its own. Waylight applies the same rule.
  function iCloudShare(fragment) {
    if (fragment.length > 3072) return null;
    var raw;
    try { raw = decodeURIComponent(fragment); } catch (e) { return null; }
    // Printable ASCII only. The fixed prefix leaves no room for another host, scheme, user or port.
    if (raw.length > 1024 || !/^[\x21-\x7E]+$/.test(raw)) return null;
    var parts = /^https:\/\/www\.icloud\.com\/share\/([^?#]+)([?#].*)?$/i.exec(raw);
    if (!parts) return null;
    // The path may not climb out of /share/, however its dots and slashes are written.
    var path;
    try { path = decodeURIComponent(parts[1].replace(/\/$/, "")); } catch (e) { return null; }
    if (path.indexOf("\\") >= 0) return null;
    var climbs = path.split("/").some(function (s) { return s === "" || s === "." || s === ".."; });
    return climbs ? null : raw;
  }

  var share = iCloudShare(location.hash.slice(1));
  // Always the app's own scheme: a tap on this page never opens a link to this same website in the
  // app, and the iCloud link itself would leave Waylight out of the asking.
  var link = share && "waylight://friend/#" + encodeURIComponent(share);

  // Safari's own banner: Open if Waylight is installed, and the App Store if not.
  var banner = document.createElement("meta");
  banner.name = "apple-itunes-app";
  banner.content = "app-id=6849316032" + (share ? ", app-argument=" + link : "");
  document.head.appendChild(banner);

  document.addEventListener("DOMContentLoaded", function () {
    if (share) {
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
      document.getElementById("inside").hidden = false;
    }
  });
  // Another link tapped while this page is open changes only the part after #.
  window.addEventListener("hashchange", function () { location.reload(); });
})();
