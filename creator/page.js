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
    }
    if (handle === "join") {
      // Not a creator's page: "join" is the link for people who want to make their own.
      join();
    } else if (good) {
      // The App Store passes nothing on to the app, so Get Waylight copies this link, and the app's
      // first screen offers to paste it. The link still opens the App Store either way.
      document.getElementById("new").textContent =
        "New to Waylight? Get Waylight also copies this link. When you first open the app, tap Paste to see their page.";
      document.getElementById("get").addEventListener("click", function () {
        var copied = document.getElementById("copied");
        copied.textContent = copy("https://waylight.earth/creator/#" + handle)
          ? "Link copied. In Waylight, tap Paste on the first screen. If the App Store doesn't open, search for Waylight there."
          : "The link couldn't be copied. Once Waylight is set up, come back and tap the link again.";
        copied.hidden = false;
      });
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
  function join() {
    document.title = "Make your own creator page on Waylight";
    say("title", "Make your own creator page");
    say("intro", "Show the countries you've been to on a page anyone with your link can open in Waylight, a travel passport for iPhone and iPad. You choose the link and what people see.");
    say("new", "New to Waylight? Set it up and add your travels. Then open the Friends tab and tap Creator page.");
    say("needs", "");
    say("free", "It's free. You need to be 18 or older and signed in to iCloud. Making a page needs Waylight 1.11 or later.");
    say("whose", "");
  }
  function say(id, words) { document.getElementById(id).textContent = words; }

  // Copies at once, before the App Store opens. The newer way answers later, which can be too late.
  function copy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.appendChild(field);
    field.focus({ preventScroll: true });
    field.setSelectionRange(0, text.length);
    var done = false;
    try { done = document.execCommand("copy"); } catch (error) {}
    field.remove();
    return done;
  }

  // Another link tapped while this page is open changes only the part after #.
  window.addEventListener("hashchange", function () { location.reload(); });
})();
