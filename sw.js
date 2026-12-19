(function () {
  'use strict';

  var CACHE_NAME = 'kantong-pwa-v4';
  var PRECACHE_URLS = [
    './',
    './index.html',
    './manifest.json',
    './favicon.svg',
    './apple-touch-icon.png',
    './icon-192.png',
    './icon-512.png',
    './icon-maskable-512.png'
  ];

  self.addEventListener('install', function (event) {
    event.waitUntil(
      caches.open(CACHE_NAME).then(function (cache) {
        return Promise.all(
          PRECACHE_URLS.map(function (url) {
            return cache.add(new Request(url, { cache: 'reload' })).catch(function () {
              // Keep install succeeding even if an optional icon was skipped
            });
          })
        );
      }).then(function () {
        return self.skipWaiting();
      })
    );
  });

  self.addEventListener('activate', function (event) {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            if (key.indexOf('kantong-pwa-') === 0 && key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return undefined;
          })
        );
      }).then(function () {
        return self.clients.claim();
      })
    );
  });

  function isHtmlNavigation(request) {
    if (request.mode === 'navigate') return true;
    var accept = request.headers.get('accept') || '';
    return accept.indexOf('text/html') !== -1;
  }

  function handleNavigation(request) {
    return caches.open(CACHE_NAME).then(function (cache) {
      var freshReq = new Request(request.url, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-cache'
      });

      var networkPromise = fetch(freshReq).then(function (response) {
        if (response && response.ok && response.type === 'basic' && !response.redirected) {
          cache.put('./index.html', response.clone());
          cache.put('./', response.clone());
        }
        return response;
      });

      var timeoutId;
      var timeoutPromise = new Promise(function (_, reject) {
        timeoutId = setTimeout(function () {
          reject(new Error('network-timeout'));
        }, 2500);
      });

      return Promise.race([networkPromise, timeoutPromise]).then(function (response) {
        clearTimeout(timeoutId);
        return response;
      }).catch(function () {
        clearTimeout(timeoutId);
        networkPromise.catch(function () {});
        return cache.match('./index.html').then(function (cachedIndex) {
          if (cachedIndex) return cachedIndex;
          return cache.match('./').then(function (cachedRoot) {
            return cachedRoot || networkPromise;
          });
        });
      });
    });
  }

  function handleStaticAsset(request) {
    return caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(request).then(function (cached) {
        var fetchPromise = fetch(request).then(function (response) {
          if (response && response.ok && response.type === 'basic') {
            cache.put(request, response.clone());
          }
          return response;
        }).catch(function () {
          return cached;
        });

        return cached || fetchPromise;
      });
    });
  }

  self.addEventListener('message', function (event) {
    var data = event.data || {};
    var replyPort = event.ports && event.ports[0];

    if (data.type === 'SKIP_WAITING') {
      self.skipWaiting();
      return;
    }

    if (data.type === 'REFRESH_CACHE') {
      event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
          return fetch(new Request('./index.html', { cache: 'no-store', credentials: 'same-origin' }))
            .then(function (res) {
              if (!res || !res.ok || res.type !== 'basic') {
                throw new Error('index-fetch-failed');
              }
              return res.text().then(function (txt) {
                if (txt.toLowerCase().indexOf('<!doctype html>') === -1) {
                  throw new Error('invalid-html');
                }
                var htmlHeaders = { 'Content-Type': 'text/html; charset=utf-8' };
                return Promise.all([
                  cache.put('./index.html', new Response(txt, { status: 200, headers: htmlHeaders })),
                  cache.put('./', new Response(txt, { status: 200, headers: htmlHeaders }))
                ]);
              });
            })
            .then(function () {
              return Promise.all(
                PRECACHE_URLS.filter(function (u) { return u !== './' && u !== './index.html'; }).map(function (url) {
                  return cache.add(new Request(url, { cache: 'reload' })).catch(function () {
                    // Optional icon refresh error must not block updating index.html
                  });
                })
              );
            })
            .then(function () {
              if (replyPort) replyPort.postMessage({ ok: true });
            })
            .catch(function () {
              if (replyPort) replyPort.postMessage({ ok: false });
            });
        })
      );
    }
  });

  self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') return;

    var url;
    try {
      url = new URL(request.url);
    } catch (err) {
      return;
    }

    if (url.origin !== self.location.origin) return;
    if (url.pathname.slice(-6) === '/sw.js') return;
    if (url.search && url.search.indexOf('_kupd=') !== -1) return;

    if (isHtmlNavigation(request)) {
      event.respondWith(handleNavigation(request));
      return;
    }

    event.respondWith(handleStaticAsset(request));
  });
})();
