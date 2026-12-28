(() => {
  const activeByHostname = {
    "www.mozfr.org": "index",
    "mozfr.org": "index",
    "blog.mozfr.org": "news",
    "forums.mozfr.org": "forum",
    "planete.mozfr.org": "planet",
  };

  const activeId = activeByHostname[window.location.hostname];

  if (!activeId) {
    return;
  }

  const activeLink = document.querySelector(
    `#nav-main a[data-menu-id="${activeId}"]`
  );

  if (activeLink) {
    activeLink.classList.add("active");
    activeLink.setAttribute("aria-current", "page");
  }
})();
