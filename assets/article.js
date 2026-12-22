const toc = document.querySelector(".doc-toc");

if (toc) {
  const chapters = [...toc.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  })).filter(chapter => chapter.heading);
  let activeChapter;
  let queued = false;

  function updateCurrentChapter() {
    queued = false;
    if (!chapters.length) return;

    const scroller = document.scrollingElement;
    const bottom = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    const readingLine = Math.max(innerHeight * .22, 96);
    let chapter = chapters[0];

    for (const candidate of chapters) {
      if (candidate.heading.getBoundingClientRect().top <= readingLine) chapter = candidate;
    }

    const last = chapters[chapters.length - 1];
    if (bottom > 0 && bottom - scroller.scrollTop <= 2 && last.heading.getBoundingClientRect().top < innerHeight) {
      chapter = last;
    }

    if (chapter !== activeChapter) {
      activeChapter?.link.removeAttribute("aria-current");
      chapter.link.setAttribute("aria-current", "location");
      activeChapter = chapter;
    }
  }

  function scheduleUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateCurrentChapter);
  }

  addEventListener("scroll", scheduleUpdate, { passive: true });
  addEventListener("resize", scheduleUpdate);
  addEventListener("hashchange", scheduleUpdate);
  addEventListener("pageshow", scheduleUpdate);
  document.fonts?.ready.then(scheduleUpdate);
  scheduleUpdate();
}
