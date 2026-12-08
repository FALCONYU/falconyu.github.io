/**
 * Chirpy UI language toggle.
 *
 * Default language is Chinese (site.lang = zh-CN). The button in the
 * sidebar switches only the theme's UI strings to English and stores the
 * choice in localStorage. Article bodies are not translated.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'chirpy-ui-lang';
  var DEFAULT_LANG = 'zh';

  // Chinese UI string -> English UI string.
  var TEXT = {
    '首页': 'HOME',
    '分类': 'CATEGORIES',
    '标签': 'TAGS',
    '归档': 'ARCHIVES',
    '关于': 'ABOUT',
    '文章': 'POST',
    '发表于': 'Posted',
    '更新于': 'Updated',
    '作者': 'By',
    '分享': 'Share',
    '相关文章': 'Related Posts',
    '最近更新': 'Recently Updated',
    '热门标签': 'Trending Tags',
    '文章内容': 'Contents',
    '目录': 'Contents',
    '搜索...': 'Search...',
    '搜索': 'Search',
    '取消': 'Cancel',
    '搜索结果为空': 'No results found.',
    '保留部分权利。': 'Some rights reserved.',
    '上一篇': 'Previous',
    '下一篇': 'Next',
    '分享链接': 'Share link',
    '链接已复制！': 'Link copied!',
    '阅读更多': 'Read more',
    '评论': 'Comments',
    '本文由作者按照': 'This post is licensed under'
  };

  var EN_TO_ZH = {};
  Object.keys(TEXT).forEach(function (key) {
    EN_TO_ZH[TEXT[key]] = key;
  });

  // Only touch these UI regions; never the article body.
  var ZONES = [
    '#sidebar',
    '#topbar-wrapper',
    '#search-results',
    '#search-result-wrapper',
    '.post-meta',
    '.post-tail-wrapper',
    '#toc-wrapper',
    '#panel-wrapper',
    '#related-posts',
    '.post-navigation',
    '.pagination',
    'footer'
  ];

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function translateTextNodes(lang) {
    var map = lang === 'en' ? TEXT : EN_TO_ZH;

    ZONES.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (zone) {
        var walker = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
          acceptNode: function (node) {
            var parent = node.parentElement;
            if (!parent || !node.nodeValue.trim()) {
              return NodeFilter.FILTER_REJECT;
            }
            if (parent.closest('script, style, code, pre, article .content, article .post-content')) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        });

        var nodes = [];
        while (walker.nextNode()) {
          nodes.push(walker.currentNode);
        }

        nodes.forEach(function (node) {
          var raw = node.nodeValue;
          var text = raw.trim();
          if (map[text]) {
            node.nodeValue = raw.replace(text, map[text]);
          }
        });
      });
    });
  }

  function swapAttr(el, attr, zh, en, lang) {
    if (!el) {
      return;
    }
    var value = el.getAttribute(attr);
    if (lang === 'en' && value === zh) {
      el.setAttribute(attr, en);
    } else if (lang === 'zh' && value === en) {
      el.setAttribute(attr, zh);
    }
  }

  function translateAttributes(lang) {
    swapAttr(document.getElementById('search-input'), 'placeholder', '搜索...', 'Search...', lang);

    document.querySelectorAll('.post-navigation [aria-label]').forEach(function (el) {
      swapAttr(el, 'aria-label', '上一篇', 'Previous', lang);
      swapAttr(el, 'aria-label', '下一篇', 'Next', lang);
    });

    document.querySelectorAll('[title]').forEach(function (el) {
      swapAttr(el, 'title', '分享链接', 'Share link', lang);
    });

    document.querySelectorAll('[data-bs-original-title]').forEach(function (el) {
      swapAttr(el, 'data-bs-original-title', '分享链接', 'Share link', lang);
    });

    document.querySelectorAll('[data-title-succeed]').forEach(function (el) {
      swapAttr(el, 'data-title-succeed', '链接已复制！', 'Link copied!', lang);
    });
  }

  function updateButton(lang) {
    var button = document.getElementById('lang-toggle');
    if (!button) {
      return;
    }
    var label = button.querySelector('.lang-label');
    if (label) {
      label.textContent = lang === 'en' ? '中' : 'EN';
    }
    var title = lang === 'en' ? '切换到中文' : 'Switch to English';
    button.setAttribute('aria-label', title);
    button.setAttribute('title', title);
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    translateTextNodes(lang);
    translateAttributes(lang);
    updateButton(lang);
  }

  function createButton() {
    var bottom = document.querySelector('.sidebar-bottom');
    if (!bottom || document.getElementById('lang-toggle')) {
      return;
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'lang-toggle';
    button.className = 'btn btn-link nav-link';
    button.innerHTML = '<span class="lang-label">EN</span>';
    button.addEventListener('click', function () {
      var next = getSavedLang() === 'en' ? 'zh' : 'en';
      saveLang(next);
      applyLang(next);
    });

    bottom.insertBefore(button, bottom.firstChild);
  }

  function init() {
    createButton();
    applyLang(getSavedLang());

    // The search box injects result HTML dynamically; re-apply when it does.
    var results = document.getElementById('search-results');
    if (results && window.MutationObserver) {
      new MutationObserver(function () {
        applyLang(getSavedLang());
      }).observe(results, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
