"use strict";
// ==UserScript==
// @name         hacker-news
// @namespace    Paul-16098
// @version      1.0.3
// @author       Paul-16098
// @match        https://news.ycombinator.com/
// @match        https://news.ycombinator.com/?p=*
// @match        https://news.ycombinator.com/news*
// @run-at       document-idle
// @license      MIT
// @supportURL   https://github.com/Paul-16098/userjs/issues/
// @homepageURL  https://github.com/Paul-16098/userjs/README.md
// ==/UserScript==
document.querySelectorAll("tr[id].athing.submission").forEach((submission) => {
    let url = submission.nextElementSibling.querySelector("td.subtext > span.subline > a[href*='item?id=']")?.href;
    if (url) {
        submission.querySelector("td.title > span.titleline > a[href]").href = url;
    }
});
//# sourceMappingURL=https://github.com/Paul-16098/userjs/raw/dev/hacker-news/hacker-news.user.js.map