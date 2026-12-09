/* ==========================================================================
   王安安数据中心 · 全站统一头部菜单脚本 (同步挂载，零闪烁、零事件丢失)
   用法：在页面顶部放置 #anan-site-header 容器并同步引入本脚本即可。
   ========================================================================== */
(function () {
  var host = document.getElementById('anan-site-header');
  if (!host || host.getAttribute('data-sh-ready') === '1') return;
  host.setAttribute('data-sh-ready', '1');

  var path = (window.location.pathname || '').replace(/\\/g, '/');
  var inReports = path.indexOf('/reports/') !== -1;
  var base = inReports ? '../' : './';
  var isReport = host.getAttribute('data-page-type') === 'report' || host.classList.contains('mui-appbar');

  function safeGet(k, fb) { try { return window.localStorage.getItem(k) || fb; } catch (e) { return fb; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }

  var isPreview = /[?&]preview=1\b/.test(window.location.search || '');
  if (isReport) {
    document.documentElement.classList.add('sh-is-report');
    (function installEditorialChartPalette() {
      if (window.__ananEditorialCanvasPatched) return;
      window.__ananEditorialCanvasPatched = true;
      var SOLID_LIGHT = {
        '#0073E6': '#8B1E2E', '#3399FF': '#8B1E2E', '#0066CC': '#8B1E2E', '#0059B2': '#6E1522',
        '#004C99': '#6E1522', '#66B2FF': '#A32638', '#2563EB': '#8B1E2E', '#3B82F6': '#8B1E2E',
        '#60A5FA': '#A32638', '#0284C7': '#8B1E2E', '#0EA5E9': '#8B1E2E', '#38BDF8': '#A32638',
        '#1D4ED8': '#6E1522', '#335CFF': '#8B1E2E', '#1985F1': '#8B1E2E',
        '#16A34A': '#1E5641', '#22C55E': '#1E5641', '#15803D': '#1E5641', '#1AA251': '#1E5641',
        '#34D399': '#287055', '#10B981': '#1E5641', '#059669': '#1E5641', '#4ADE80': '#287055',
        '#66BB6A': '#287055', '#0F766E': '#1E5641', '#0D9488': '#1E5641', '#1FC16B': '#1E5641',
        '#3F6212': '#1E5641', '#65A30D': '#1E5641', '#A3E635': '#287055',
        '#D97706': '#9A6721', '#F59E0B': '#9A6721', '#FFB74D': '#9A6721', '#FBBF24': '#9A6721',
        '#B45309': '#9A6721', '#DEA500': '#9A6721', '#EA580C': '#9A6721', '#F97316': '#9A6721',
        '#F2552C': '#8B1E2E',
        '#7C3AED': '#354F63', '#6D28D9': '#354F63', '#A78BFA': '#354F63', '#8B5CF6': '#354F63',
        '#6366F1': '#354F63', '#4F46E5': '#354F63', '#818CF8': '#354F63', '#C084FC': '#354F63',
        '#DC2626': '#A62626', '#EB0014': '#A62626', '#EF4444': '#A62626', '#FF6B6B': '#A62626',
        '#E11D48': '#A62626', '#F43F5E': '#A62626', '#FB3748': '#A62626'
      };
      var SOLID_DARK = {
        '#0073E6': '#DE6876', '#3399FF': '#DE6876', '#0066CC': '#DE6876', '#0059B2': '#EA828F',
        '#004C99': '#B94857', '#66B2FF': '#E67D8A', '#2563EB': '#DE6876', '#3B82F6': '#DE6876',
        '#60A5FA': '#E67D8A', '#0284C7': '#DE6876', '#0EA5E9': '#DE6876', '#38BDF8': '#E67D8A',
        '#1D4ED8': '#B94857', '#335CFF': '#DE6876', '#1985F1': '#DE6876',
        '#16A34A': '#52B18B', '#22C55E': '#52B18B', '#15803D': '#52B18B', '#1AA251': '#52B18B',
        '#34D399': '#64C29C', '#10B981': '#52B18B', '#059669': '#52B18B', '#4ADE80': '#64C29C',
        '#66BB6A': '#64C29C', '#0F766E': '#52B18B', '#0D9488': '#52B18B', '#1FC16B': '#52B18B',
        '#3F6212': '#52B18B', '#65A30D': '#52B18B', '#A3E635': '#64C29C',
        '#D97706': '#D8A452', '#F59E0B': '#D8A452', '#FFB74D': '#D8A452', '#FBBF24': '#D8A452',
        '#B45309': '#D8A452', '#DEA500': '#D8A452', '#EA580C': '#D8A452', '#F97316': '#D8A452',
        '#F2552C': '#DE6876',
        '#7C3AED': '#7FA5C2', '#6D28D9': '#7FA5C2', '#A78BFA': '#7FA5C2', '#8B5CF6': '#7FA5C2',
        '#6366F1': '#7FA5C2', '#4F46E5': '#7FA5C2', '#818CF8': '#7FA5C2', '#C084FC': '#7FA5C2',
        '#DC2626': '#E56B6F', '#EB0014': '#E56B6F', '#EF4444': '#E56B6F', '#FF6B6B': '#E56B6F',
        '#E11D48': '#E56B6F', '#F43F5E': '#E56B6F', '#FB3748': '#E56B6F'
      };
      var STOP_LIGHT = {
        '#3399FF': '#A32638', '#66B2FF': '#A32638', '#38BDF8': '#A32638', '#60A5FA': '#A32638', '#0EA5E9': '#A32638', '#3B82F6': '#A32638',
        '#0073E6': '#751725', '#0066CC': '#751725', '#0059B2': '#751725', '#004C99': '#6E1522', '#2563EB': '#751725', '#0284C7': '#751725', '#1D4ED8': '#6E1522',
        '#22C55E': '#287055', '#34D399': '#287055', '#4ADE80': '#287055', '#66BB6A': '#287055', '#10B981': '#287055',
        '#16A34A': '#194736', '#15803D': '#194736', '#1AA251': '#194736', '#059669': '#194736', '#0F766E': '#194736', '#0D9488': '#194736',
        '#FFB74D': '#B57C2D', '#FBBF24': '#B57C2D', '#F59E0B': '#B57C2D',
        '#D97706': '#7F5216', '#B45309': '#7F5216', '#DEA500': '#7F5216', '#EA580C': '#7F5216',
        '#A78BFA': '#4A6A82', '#8B5CF6': '#4A6A82', '#C084FC': '#4A6A82',
        '#7C3AED': '#293F50', '#6D28D9': '#293F50', '#4F46E5': '#293F50',
        '#FF6B6B': '#C23838', '#EF4444': '#B52D2D', '#DC2626': '#851C1C', '#EB0014': '#851C1C'
      };
      var STOP_DARK = {
        '#3399FF': '#E67D8A', '#66B2FF': '#E67D8A', '#38BDF8': '#E67D8A', '#60A5FA': '#E67D8A', '#0EA5E9': '#E67D8A', '#3B82F6': '#E67D8A',
        '#0073E6': '#B94857', '#0066CC': '#B94857', '#0059B2': '#B94857', '#004C99': '#A23A48', '#2563EB': '#B94857', '#0284C7': '#B94857', '#1D4ED8': '#A23A48',
        '#22C55E': '#64C29C', '#34D399': '#64C29C', '#4ADE80': '#64C29C', '#66BB6A': '#64C29C', '#10B981': '#64C29C',
        '#16A34A': '#3A8B6B', '#15803D': '#3A8B6B', '#1AA251': '#3A8B6B', '#059669': '#3A8B6B', '#0F766E': '#3A8B6B', '#0D9488': '#3A8B6B',
        '#FFB74D': '#E2B568', '#FBBF24': '#E2B568', '#F59E0B': '#E2B568',
        '#D97706': '#B58438', '#B45309': '#B58438', '#DEA500': '#B58438', '#EA580C': '#B58438',
        '#A78BFA': '#95B7D1', '#8B5CF6': '#95B7D1', '#C084FC': '#95B7D1',
        '#7C3AED': '#6389A8', '#6D28D9': '#6389A8', '#4F46E5': '#6389A8',
        '#FF6B6B': '#EE8387', '#EF4444': '#E56B6F', '#DC2626': '#BE4C51', '#EB0014': '#BE4C51'
      };
      var RGB_GROUP = {
        '0,115,230': 'p', '51,153,255': 'p', '0,102,204': 'p', '0,89,178': 'p', '37,99,235': 'p',
        '59,130,246': 'p', '14,165,233': 'p', '2,132,199': 'p', '56,189,248': 'p', '96,165,250': 'p', '51,92,255': 'p',
        '22,163,74': 's', '34,197,94': 's', '21,128,61': 's', '26,162,81': 's', '16,185,129': 's',
        '52,211,153': 's', '15,118,110': 's', '31,193,107': 's', '102,187,106': 's', '101,163,13': 's',
        '217,119,6': 'w', '245,158,11': 'w', '255,183,77': 'w', '251,191,36': 'w', '180,83,9': 'w', '222,165,0': 'w',
        '124,58,237': 'v', '109,40,217': 'v', '167,139,250': 'v', '139,92,246': 'v', '99,102,241': 'v',
        '220,38,38': 'e', '235,0,20': 'e', '239,68,68': 'e', '255,107,107': 'e', '251,55,72': 'e'
      };
      var RGB_LIGHT = { p: '139, 30, 46', s: '30, 86, 65', w: '154, 103, 33', v: '53, 79, 99', e: '166, 38, 38' };
      var RGB_DARK  = { p: '222, 104, 118', s: '82, 177, 139', w: '216, 164, 82', v: '127, 165, 194', e: '229, 107, 111' };

      function remapColor(val) {
        return val;
      }

      try {
        var origAddStopFn = null;
        var origFillStyleSet = null;
        if (window.CanvasGradient && CanvasGradient.prototype && CanvasGradient.prototype.addColorStop) {
          var origAddStop = CanvasGradient.prototype.addColorStop;
          origAddStopFn = origAddStop;
          CanvasGradient.prototype.addColorStop = function (offset, color) {
            return origAddStop.call(this, offset, remapColor(color, true));
          };
        }
        if (window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype) {
          ['fillStyle', 'strokeStyle', 'shadowColor'].forEach(function (prop) {
            var desc = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, prop);
            if (desc && desc.set) {
              if (prop === 'fillStyle') origFillStyleSet = desc.set;
              Object.defineProperty(CanvasRenderingContext2D.prototype, prop, {
                configurable: true,
                enumerable: desc.enumerable,
                get: desc.get,
                set: function (v) { desc.set.call(this, typeof v === 'string' ? remapColor(v, false) : v); }
              });
            }
          });
        }

        // Site-wide institutional smooth area chart enhancer for all pure line/trend Canvas charts
        if (window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype && typeof window.Path2D === 'function') {
          var proto = CanvasRenderingContext2D.prototype;
          var origClearRect = proto.clearRect;
          var origSetTransform = proto.setTransform;
          var origScale = proto.scale;
          var origBeginPath = proto.beginPath;
          var origMoveTo = proto.moveTo;
          var origLineTo = proto.lineTo;
          var origBezierCurveTo = proto.bezierCurveTo;
          var origQuadraticCurveTo = proto.quadraticCurveTo;
          var origArc = proto.arc;
          var origArcTo = proto.arcTo;
          var origEllipse = proto.ellipse;
          var origRect = proto.rect;
          var origRoundRect = proto.roundRect;
          var origClosePath = proto.closePath;
          var origFillRect = proto.fillRect;
          var origFill = proto.fill;
          var origStroke = proto.stroke;

          var ctxStates = typeof WeakMap === 'function' ? new WeakMap() : null;

          function makeEmptyPath() {
            return { subpaths: 0, pts: [], closed: false, hasArcOrRect: false, circle: null, rectBox: null };
          }
          function makeFreshState(ctx) {
            var c = ctx.canvas;
            return {
              cw: c ? c.width : 0,
              ch: c ? c.height : 0,
              gridYs: [],
              barCount: 0,
              filledAreas: [],
              autoFilledAreas: [],
              curveVerts: [],
              haloDots: [],
              path: makeEmptyPath()
            };
          }
          function getSt(ctx) {
            var st = ctxStates ? ctxStates.get(ctx) : ctx.__ananAreaSt;
            var c = ctx.canvas;
            var cw = c ? c.width : 0, ch = c ? c.height : 0;
            if (!st || st.cw !== cw || st.ch !== ch) {
              st = makeFreshState(ctx);
              if (ctxStates) ctxStates.set(ctx, st); else ctx.__ananAreaSt = st;
            }
            return st;
          }
          function resetFrame(ctx) {
            var st = makeFreshState(ctx);
            if (ctxStates) ctxStates.set(ctx, st); else ctx.__ananAreaSt = st;
            return st;
          }
          function getCssSize(ctx) {
            var c = ctx.canvas;
            if (!c) return { w: 600, h: 300 };
            var tr = ctx.getTransform ? ctx.getTransform() : null;
            var sx = (tr && tr.a > 0) ? tr.a : (window.devicePixelRatio || 1);
            var sy = (tr && tr.d > 0) ? tr.d : sx;
            return { w: c.width / sx, h: c.height / sy };
          }
          function parseCssColor(val) {
            if (typeof val !== 'string') return null;
            var s = val.trim();
            if (!s) return null;
            if (s.charAt(0) === '#') {
              if (s.length === 4) {
                return [parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16), parseInt(s[3] + s[3], 16), 1];
              }
              if (s.length === 7 || s.length === 9) {
                var al = s.length === 9 ? parseInt(s.slice(7, 9), 16) / 255 : 1;
                return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), al];
              }
              return null;
            }
            var rx = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)$/i.exec(s);
            if (rx) {
              return [+rx[1], +rx[2], +rx[3], rx[4] !== undefined ? parseFloat(rx[4]) : 1];
            }
            return null;
          }
          function isPaperBgColor(c) {
            if (!c) return false;
            var lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
            var sat = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]);
            return sat < 24 && (lum > 232 || lum < 44);
          }
          function matchArea(list, x0, x1, yMin) {
            for (var i = 0; i < list.length; i++) {
              var a = list[i];
              if (Math.abs(a.x0 - x0) <= 8 && Math.abs(a.x1 - x1) <= 8 && Math.abs(a.yMin - yMin) <= 14) return true;
            }
            return false;
          }
          function hasDotNear(list, x, y, tol) {
            for (var i = 0; i < list.length; i++) {
              var dx = list[i].x - x, dy = list[i].y - y;
              if (dx * dx + dy * dy <= tol * tol) return true;
            }
            return false;
          }
          function buildCurvePath(pts, forceSmooth) {
            var p2 = new Path2D();
            var n = pts.length;
            if (!n) return p2;
            p2.moveTo(pts[0].x, pts[0].y);
            if (forceSmooth && n >= 3) {
              // Fritsch-Carlson monotone cubic Hermite spline (zero ripples, zero overshoot)
              var d = new Array(n - 1), dx = new Array(n - 1), m = new Array(n);
              for (var i = 0; i < n - 1; i++) {
                dx[i] = pts[i + 1].x - pts[i].x;
                d[i] = dx[i] > 1e-6 ? (pts[i + 1].y - pts[i].y) / dx[i] : 0;
              }
              m[0] = d[0];
              m[n - 1] = d[n - 2];
              for (var k = 1; k < n - 1; k++) {
                if (d[k - 1] * d[k] <= 0) m[k] = 0;
                else m[k] = (d[k - 1] + d[k]) * 0.5;
              }
              for (var s = 0; s < n - 1; s++) {
                if (Math.abs(d[s]) < 1e-9) {
                  m[s] = 0; m[s + 1] = 0;
                } else {
                  var a = m[s] / d[s], b = m[s + 1] / d[s], r2 = a * a + b * b;
                  if (r2 > 9) {
                    var t = 3 / Math.sqrt(r2);
                    m[s] = t * a * d[s];
                    m[s + 1] = t * b * d[s];
                  }
                }
              }
              for (var j = 0; j < n - 1; j++) {
                var h = dx[j] / 3;
                p2.bezierCurveTo(
                  pts[j].x + h, pts[j].y + m[j] * h,
                  pts[j + 1].x - h, pts[j + 1].y - m[j + 1] * h,
                  pts[j + 1].x, pts[j + 1].y
                );
              }
            } else {
              for (var u = 1; u < n; u++) {
                var pt = pts[u];
                if (pt.t === 'C') p2.bezierCurveTo(pt.c1x, pt.c1y, pt.c2x, pt.c2y, pt.x, pt.y);
                else if (pt.t === 'Q') p2.quadraticCurveTo(pt.c1x, pt.c1y, pt.x, pt.y);
                else p2.lineTo(pt.x, pt.y);
              }
            }
            return p2;
          }

          proto.clearRect = function (x, y, w, h) {
            var css = getCssSize(this);
            if (w >= css.w * 0.45 && h >= css.h * 0.45) resetFrame(this);
            return origClearRect.apply(this, arguments);
          };
          proto.setTransform = function () {
            if (arguments.length === 6 && arguments[1] === 0 && arguments[2] === 0 && arguments[4] === 0 && arguments[5] === 0) {
              resetFrame(this);
            } else if (arguments.length === 1 && arguments[0] && arguments[0].b === 0 && arguments[0].c === 0 && arguments[0].e === 0 && arguments[0].f === 0) {
              resetFrame(this);
            }
            return origSetTransform.apply(this, arguments);
          };
          proto.scale = function (sx, sy) {
            try {
              if (sx === sy && sx >= 1 && sx <= 4 && this.getTransform) {
                var t = this.getTransform();
                if (t.a === 1 && t.b === 0 && t.c === 0 && t.d === 1 && t.e === 0 && t.f === 0) {
                  resetFrame(this);
                }
              }
            } catch (e) {}
            return origScale.apply(this, arguments);
          };
          proto.beginPath = function () {
            getSt(this).path = makeEmptyPath();
            return origBeginPath.apply(this, arguments);
          };
          proto.moveTo = function (x, y) {
            var p = getSt(this).path;
            p.subpaths++;
            p.pts.push({ x: +x, y: +y, t: 'M' });
            return origMoveTo.apply(this, arguments);
          };
          proto.lineTo = function (x, y) {
            getSt(this).path.pts.push({ x: +x, y: +y, t: 'L' });
            return origLineTo.apply(this, arguments);
          };
          proto.bezierCurveTo = function (c1x, c1y, c2x, c2y, x, y) {
            getSt(this).path.pts.push({ x: +x, y: +y, t: 'C', c1x: +c1x, c1y: +c1y, c2x: +c2x, c2y: +c2y });
            return origBezierCurveTo.apply(this, arguments);
          };
          proto.quadraticCurveTo = function (c1x, c1y, x, y) {
            getSt(this).path.pts.push({ x: +x, y: +y, t: 'Q', c1x: +c1x, c1y: +c1y });
            return origQuadraticCurveTo.apply(this, arguments);
          };
          proto.arc = function (x, y, r, sAngle, eAngle) {
            var p = getSt(this).path;
            p.hasArcOrRect = true;
            if (p.pts.length === 0 && !p.circle && Math.abs(eAngle - sAngle) >= Math.PI * 1.98) {
              p.circle = { x: +x, y: +y, r: +r };
            } else {
              p.circle = null;
            }
            return origArc.apply(this, arguments);
          };
          if (origArcTo) {
            proto.arcTo = function () {
              getSt(this).path.hasArcOrRect = true;
              return origArcTo.apply(this, arguments);
            };
          }
          if (origEllipse) {
            proto.ellipse = function () {
              getSt(this).path.hasArcOrRect = true;
              return origEllipse.apply(this, arguments);
            };
          }
          proto.rect = function (x, y, w, h) {
            var p = getSt(this).path;
            p.hasArcOrRect = true;
            p.rectBox = { x: +x, y: +y, w: +w, h: +h };
            return origRect.apply(this, arguments);
          };
          if (origRoundRect) {
            proto.roundRect = function (x, y, w, h) {
              var p = getSt(this).path;
              p.hasArcOrRect = true;
              p.closed = true;
              p.rectBox = { x: +x, y: +y, w: +w, h: +h };
              return origRoundRect.apply(this, arguments);
            };
          }
          proto.closePath = function () {
            getSt(this).path.closed = true;
            return origClosePath.apply(this, arguments);
          };
          proto.fillRect = function (x, y, w, h) {
            try {
              var st = getSt(this), css = getCssSize(this);
              var aw = Math.abs(w), ah = Math.abs(h);
              if (aw >= 6 && aw <= css.w * 0.42 && ah >= 6 && ah <= css.h * 0.92) {
                var fs = this.fillStyle;
                var c = parseCssColor(fs);
                if (typeof fs !== 'string' || (c && c[3] >= 0.22 && !isPaperBgColor(c))) {
                  st.barCount++;
                }
              }
            } catch (e) {}
            return origFillRect.apply(this, arguments);
          };
          proto.fill = function () {
            if (arguments.length > 0) return origFill.apply(this, arguments);
            try {
              var st = getSt(this), p = st.path, css = getCssSize(this);
              var fs = this.fillStyle;
              var fc = parseCssColor(fs);

              // 1. Circle dots on auto-upgraded curves: add crisp institutional paper halo ring if missing
              if (p.circle) {
                var cr = p.circle.r;
                if (cr >= 4.0 && cr <= 9.0 && isPaperBgColor(fc)) {
                  st.haloDots.push({ x: p.circle.x, y: p.circle.y });
                } else if (cr >= 2.2 && cr <= 5.5 && st.curveVerts.length > 0 && hasDotNear(st.curveVerts, p.circle.x, p.circle.y, 2.2) && !hasDotNear(st.haloDots, p.circle.x, p.circle.y, 2.5)) {
                  var darkDot = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
                  var haloP = new Path2D();
                  haloP.arc(p.circle.x, p.circle.y, cr + 1.5, 0, Math.PI * 2);
                  this.save();
                  if (origFillStyleSet) origFillStyleSet.call(this, darkDot ? '#1A1D24' : '#FAF6F0');
                  else this.fillStyle = darkDot ? '#1A1D24' : '#FAF6F0';
                  origFill.call(this, haloP);
                  this.restore();
                  st.haloDots.push({ x: p.circle.x, y: p.circle.y });
                }
                return origFill.apply(this, arguments);
              }

              // 2. Closed area fill detection (both existing area charts & Pattern 2 drawSimChart dedup)
              if (p.closed && p.pts.length >= 5) {
                var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                for (var i = 0; i < p.pts.length; i++) {
                  var pt = p.pts[i];
                  if (pt.x < minX) minX = pt.x;
                  if (pt.x > maxX) maxX = pt.x;
                  if (pt.y < minY) minY = pt.y;
                  if (pt.y > maxY) maxY = pt.y;
                }
                var spanX = maxX - minX, spanY = maxY - minY;
                var lastP = p.pts[p.pts.length - 1], prevP = p.pts[p.pts.length - 2];
                var isAreaPoly = spanX >= Math.max(50, css.w * 0.25) &&
                  Math.abs(lastP.y - prevP.y) <= 2.5 &&
                  lastP.y >= maxY - 2.5 &&
                  Math.abs(lastP.x - prevP.x) >= spanX * 0.72;
                if (isAreaPoly) {
                  // If we ALREADY auto-filled this exact curve during stroke(), suppress the duplicate jagged fill!
                  if (matchArea(st.autoFilledAreas, minX, maxX, minY)) {
                    return;
                  }
                  st.filledAreas.push({ x0: minX, x1: maxX, yMin: minY, yMax: maxY });
                  return origFill.apply(this, arguments);
                }
                // Check vertical/rounded bar fills (exclude low-alpha hover bands & small pill badges)
                if (spanX >= 6 && spanX <= css.w * 0.42 && spanY >= 8 && spanY <= css.h * 0.92) {
                  var isOpaqueBar = typeof fs !== 'string' || (fc && fc[3] >= 0.22 && !isPaperBgColor(fc));
                  var plotB = st.gridYs.length ? Math.max.apply(null, st.gridYs) : 0;
                  var isPillBadge = spanY <= 24 && spanX > spanY * 1.4 && (!plotB || Math.abs(maxY - plotB) > 8);
                  if (isOpaqueBar && !isPillBadge) st.barCount++;
                }
              } else if (p.rectBox) {
                var rw = Math.abs(p.rectBox.w), rh = Math.abs(p.rectBox.h);
                if (rw >= 6 && rw <= css.w * 0.42 && rh >= 8 && rh <= css.h * 0.92) {
                  var isOpaqueR = typeof fs !== 'string' || (fc && fc[3] >= 0.22 && !isPaperBgColor(fc));
                  var plotBR = st.gridYs.length ? Math.max.apply(null, st.gridYs) : 0;
                  var isPillR = rh <= 24 && rw > rh * 1.4 && (!plotBR || Math.abs(p.rectBox.y + rh - plotBR) > 8);
                  if (isOpaqueR && !isPillR) st.barCount++;
                }
              }
            } catch (e) {}
            return origFill.apply(this, arguments);
          };
          proto.stroke = function () {
            if (arguments.length > 0) return origStroke.apply(this, arguments);
            try {
              var st = getSt(this), p = st.path, css = getCssSize(this);
              // Track horizontal gridlines to discover exact plotBottom baseline
              if (p.subpaths === 1 && p.pts.length === 2 && !p.hasArcOrRect && !p.closed) {
                if (Math.abs(p.pts[0].y - p.pts[1].y) <= 1.0 && Math.abs(p.pts[1].x - p.pts[0].x) >= Math.max(60, css.w * 0.25)) {
                  st.gridYs.push(p.pts[0].y);
                }
                return origStroke.apply(this, arguments);
              }
              // Check if current open path is a data trend line (monotonic X, >= 3 points, solid stroke)
              if (p.subpaths === 1 && !p.closed && !p.hasArcOrRect && p.pts.length >= 3) {
                var tr = this.getTransform ? this.getTransform() : null;
                var notRotated = !tr || (Math.abs(tr.b) < 0.01 && Math.abs(tr.c) < 0.01);
                var dash = this.getLineDash ? this.getLineDash() : [];
                var pts = p.pts;
                var monotonic = notRotated && this.lineWidth >= 1.4 && dash.length === 0;
                var allStraight = true, minY = pts[0].y, maxY = pts[0].y;
                if (monotonic) {
                  for (var k = 1; k < pts.length; k++) {
                    if (!(pts[k].x > pts[k - 1].x + 0.5)) { monotonic = false; break; }
                    if (pts[k].t !== 'L') allStraight = false;
                    if (pts[k].y < minY) minY = pts[k].y;
                    if (pts[k].y > maxY) maxY = pts[k].y;
                  }
                }
                var minX = pts[0].x, maxX = pts[pts.length - 1].x;
                var spanX = maxX - minX;
                if (monotonic && spanX >= Math.max(60, css.w * 0.25)) {
                  var sc = parseCssColor(this.strokeStyle);
                  if (sc && sc[3] >= 0.35) {
                    var alreadyFilled = matchArea(st.filledAreas, minX, maxX, minY);
                    if (!alreadyFilled && st.barCount < 2) {
                      var plotBottom = st.gridYs.length ? Math.max.apply(null, st.gridYs) : Math.min(css.h - 20, Math.max(maxY + 24, css.h - 32));
                      if (plotBottom < maxY) plotBottom = maxY + 6;
                      var curvePath = buildCurvePath(pts, allStraight);
                      var areaPath = buildCurvePath(pts, allStraight);
                      areaPath.lineTo(maxX, plotBottom);
                      areaPath.lineTo(minX, plotBottom);
                      areaPath.closePath();

                      var isDarkTheme = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
                      var gradTop = Math.max(0, minY - 6);
                      var grad = this.createLinearGradient(0, gradTop, 0, plotBottom);
                      var rgbStr = sc[0] + ',' + sc[1] + ',' + sc[2];
                      if (origAddStopFn) {
                        origAddStopFn.call(grad, 0, 'rgba(' + rgbStr + ',' + (isDarkTheme ? '0.18' : '0.12') + ')');
                        origAddStopFn.call(grad, 0.72, 'rgba(' + rgbStr + ',' + (isDarkTheme ? '0.045' : '0.03') + ')');
                        origAddStopFn.call(grad, 1, 'rgba(' + rgbStr + ',' + (isDarkTheme ? '0.008' : '0.004') + ')');
                      } else {
                        grad.addColorStop(0, 'rgba(' + rgbStr + ',' + (isDarkTheme ? '0.18' : '0.12') + ')');
                        grad.addColorStop(1, 'rgba(' + rgbStr + ',' + (isDarkTheme ? '0.008' : '0.004') + ')');
                      }
                      this.save();
                      if (origFillStyleSet) origFillStyleSet.call(this, grad);
                      else this.fillStyle = grad;
                      origFill.call(this, areaPath);
                      this.restore();

                      st.autoFilledAreas.push({ x0: minX, x1: maxX, yMin: minY, yMax: maxY });
                      for (var vi = 0; vi < pts.length; vi++) st.curveVerts.push({ x: pts[vi].x, y: pts[vi].y });
                      return origStroke.call(this, curvePath);
                    }
                    // For combo bar+line charts, keep bars clean without area wash, but smooth jagged lines
                    if (st.barCount >= 2 && allStraight) {
                      return origStroke.call(this, buildCurvePath(pts, true));
                    }
                  }
                }
              }
            } catch (e) {}
            return origStroke.apply(this, arguments);
          };
        }
      } catch (e) {}

      // Harmonize inline HTML legend dots & telemetry bars painted with legacy colors
      function harmonizeInlineDots() {
        var VAR_MAP = { p: 'var(--chart-c1)', s: 'var(--chart-c2)', w: 'var(--chart-c3)', v: 'var(--chart-c4)', e: 'var(--accent-error)' };
        var nodes = document.querySelectorAll('.legend-dot[style], .bm-tel-bar-fill[style]');
        for (var i = 0; i < nodes.length; i++) {
          var el = nodes[i];
          var bg = (el.style.backgroundColor || el.style.background || '').trim();
          var rx = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(bg);
          if (rx) {
            var grp = RGB_GROUP[rx[1] + ',' + rx[2] + ',' + rx[3]];
            if (grp && VAR_MAP[grp]) el.style.background = VAR_MAP[grp];
          }
        }
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', harmonizeInlineDots);
      } else {
        harmonizeInlineDots();
      }
    })();
  }
  if (isPreview) {
    document.documentElement.classList.add('sh-preview-mode');
    document.documentElement.setAttribute('data-sidebar-collapsed', '1');
    if (document.body) document.body.classList.add('sidebar-collapsed');
  } else if (isReport) {
    (function loadReportPptAssets() {
      if (document.getElementById('anan-report-ppt-css')) return;
      var head = document.head || document.documentElement;
      if (!head) return;
      var css = document.createElement('link');
      css.id = 'anan-report-ppt-css';
      css.rel = 'stylesheet';
      css.href = base + 'assets/report-ppt.css';
      head.appendChild(css);

      var js = document.createElement('script');
      js.id = 'anan-report-ppt-js';
      js.src = base + 'assets/report-ppt.js';
      js.defer = true;
      head.appendChild(js);
    })();
  }

  var urlParams = (function () {
    try { return new URLSearchParams(window.location.search || ''); } catch (e) { return null; }
  })();
  var darkMql = (typeof window.matchMedia === 'function')
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;
  function getSystemTheme() {
    return (darkMql && darkMql.matches) ? 'dark' : 'light';
  }
  var savedTheme = safeGet('anan_theme', '') || safeGet('mui-mode', '');
  var qTheme = urlParams ? urlParams.get('theme') : null;
  var qLang = urlParams ? urlParams.get('lang') : null;
  var desiredTheme = (isPreview && (qTheme === 'dark' || qTheme === 'light' || qTheme === 'paper'))
    ? qTheme
    : ((savedTheme === 'dark' || savedTheme === 'light') ? savedTheme : getSystemTheme());
  var desiredLang = (qLang === 'en' || qLang === 'zh')
    ? qLang
    : safeGet('anan_lang', '');

  document.documentElement.setAttribute('data-theme', desiredTheme);
  document.documentElement.setAttribute('data-mui-color-scheme', desiredTheme === 'dark' ? 'dark' : 'light');
  if (desiredLang === 'en' || desiredLang === 'zh') {
    document.documentElement.setAttribute('lang', desiredLang === 'en' ? 'en' : 'zh-CN');
    document.documentElement.setAttribute('data-lang', desiredLang);
  }

  function isEn() {
    var dl = (document.documentElement.getAttribute('data-lang') || '').toLowerCase();
    if (dl === 'en') return true;
    if (dl === 'zh') return false;
    var l = (document.documentElement.getAttribute('lang') || safeGet('anan_lang', 'zh')).toLowerCase();
    return l.indexOf('en') === 0;
  }

  function isDark() {
    return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  }

  var LOGO_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><rect x="2" y="2.5" width="4.5" height="11" rx="1.5" fill="currentColor"/><rect x="9.5" y="2.5" width="4.5" height="6.5" rx="1.5" fill="currentColor" opacity="0.72"/><circle cx="11.75" cy="11.75" r="1.75" fill="#ffffff"/></svg>';
  var CHEV_SVG = '<svg class="sh-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';
  var ARROW_NE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';
  var SEARCH_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var MENU_SVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';

  var curFile = path.split('/').pop() || 'index.html';
  var activeHome = (!inReports && (curFile === 'index.html' || curFile === '')) ? ' is-active' : '';
  var activeBlocks = (curFile === 'blocks.html' || curFile === 'google-executives.html') ? ' is-active' : '';

  // 详情页左侧 PC 端菜单按钮：三横图标 (☰)
  var sidebarBtnHtml = isReport
    ? '<button type="button" id="sidebarToggleBtn" class="mui-icon-btn" aria-label="切换目录侧边栏" title="展开/收起章节目录">' + MENU_SVG + '</button>'
    : '';

  // 所有页面搜索栏统一与主页保持一致（快速搜索... /）
  var searchHtml = '<button type="button" class="sh-search-pill" id="sh-open-search">' +
      '<span style="display:inline-flex;align-items:center;gap:6px;">' + SEARCH_SVG + '<span data-sh-zh="快速搜索..." data-sh-en="Quick search...">快速搜索...</span></span>' +
      '<span class="sh-kbd">/</span>' +
    '</button>';

  var langHtml = isReport
    ? '<div id="langSwitchGroup" class="mui-lang-switch" role="group" aria-label="语言切换">' +
        '<button type="button" id="langZhBtn" class="mui-lang-btn active" data-lang="zh" aria-pressed="true">中</button>' +
        '<button type="button" id="langEnBtn" class="mui-lang-btn" data-lang="en" aria-pressed="false">EN</button>' +
      '</div>'
    : '<button type="button" class="sh-lang-btn" id="sh-lang-toggle" aria-label="中英文切换">EN</button>';

  // 详情页原有脚本兼容钩子（隐藏，确保切换高管/产品/主题/语言零报错）
  var compatStubs = isReport
    ? '<div style="display:none;" aria-hidden="true">' +
        '<input type="search" id="quickJumpInput" autocomplete="off" /><div id="quickJumpPopover"></div>' +
        '<button type="button" id="appbarThemeBtn"><span id="appbarThemeIcon"></span><span id="appbarThemeLabel"></span></button>' +
        '<button type="button" id="appbarDensityBtn"></button>' +
        '<span id="appbarMonogram"></span><span id="appbarCrumbCurrent"></span>' +
        '<span id="appbarBadgePlatform"></span><span id="appbarBadgeStatus"></span>' +
      '</div>'
    : '';

  host.innerHTML = '' +
    '<div class="sh-inner">' +
      '<div class="sh-left">' +
        sidebarBtnHtml +
        '<a href="' + base + 'index.html" class="sh-brand">' +
          '<span class="sh-brand-mark" aria-hidden="true">' + LOGO_SVG + '</span>' +
          '<span class="sh-brand-name brand-name" data-sh-zh="王安安" data-sh-en="Anan">王安安</span>' +
        '</a>' +
      '</div>' +

      '<nav class="sh-nav" aria-label="主导航">' +
        '<a href="' + base + 'index.html" class="sh-nav-link' + activeHome + '" data-sh-zh="首页" data-sh-en="Home">首页</a>' +
        '<div class="sh-nav-item">' +
          '<button type="button" class="sh-nav-link" data-sh-dd>' +
            '<span data-sh-zh="研究专栏" data-sh-en="Research">研究专栏</span>' + CHEV_SVG +
          '</button>' +
          '<div class="sh-dropdown">' +
            '<a href="' + base + 'reports/On_11_Blockbuster_Products.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="公司与产品拆解" data-sh-en="Company &amp; Products">公司与产品拆解</span><span class="sh-dd-desc" data-sh-zh="昂跑 11 大爆款矩阵与 66.9% 毛利经济学" data-sh-en="On Holding 11 blockbusters &amp; 66.9% gross margin">昂跑 11 大爆款矩阵与 66.9% 毛利经济学</span></span>' +
            '</a>' +
            '<a href="' + base + 'reports/Google_20_Senior_Executives.single.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="高管全景图谱" data-sh-en="Executive Power Map">高管全景图谱</span><span class="sh-dd-desc" data-sh-zh="Alphabet 20 大核心高管权力版图与资本配置" data-sh-en="Alphabet 20 senior executives &amp; capital allocation">Alphabet 20 大核心高管权力版图与资本配置</span></span>' +
            '</a>' +
            '<a href="' + base + 'reports/Altria_Corporate_Culture_Analysis.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="企业文化与组织" data-sh-en="Culture &amp; Org">企业文化与组织</span><span class="sh-dd-desc" data-sh-zh="奥驰亚 5,900 人极简中台与 57 年股息复利" data-sh-en="Altria 5,900-staff lean hub &amp; 57-yr dividend">奥驰亚 5,900 人极简中台与 57 年股息复利</span></span>' +
            '</a>' +
            '<a href="' + base + 'reports/steve_jobs_1955_2011_15.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="领袖与投资大师档案" data-sh-en="Founders &amp; Investors">领袖与投资大师档案</span><span class="sh-dd-desc" data-sh-zh="乔布斯全栈闭环、巴菲特、芒格、段永平深度专论" data-sh-en="Jobs monograph, Buffett, Munger &amp; Duan Yongping">乔布斯全栈闭环、巴菲特、芒格、段永平深度专论</span></span>' +
            '</a>' +
          '</div>' +
        '</div>' +

        '<a href="' + base + 'blocks.html" class="sh-nav-link' + activeBlocks + '" data-sh-zh="研报库" data-sh-en="Blocks">研报库</a>' +
        '<a href="' + base + 'index.html#coverage" class="sh-nav-link" data-sh-zh="研究覆盖" data-sh-en="Coverage">研究覆盖</a>' +
        '<a href="' + base + 'index.html#principles" class="sh-nav-link" data-sh-zh="公司档案" data-sh-en="Companies">公司档案</a>' +

        '<div class="sh-nav-item">' +
          '<button type="button" class="sh-nav-link" data-sh-dd>' +
            '<span data-sh-zh="更多档案" data-sh-en="Resources">更多档案</span>' + CHEV_SVG +
          '</button>' +
          '<div class="sh-dropdown">' +
            '<a href="' + base + 'reports/drv_google_09.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="Google 12 大产品中枢" data-sh-en="Google 12 Products Hub">Google 12 大产品中枢</span><span class="sh-dd-desc" data-sh-zh="Search · YouTube · Cloud · Gemini 全景商业拆解" data-sh-en="Search, YouTube, Cloud &amp; Gemini interactive hub">Search · YouTube · Cloud · Gemini 全景商业拆解</span></span>' +
            '</a>' +
            '<a href="' + base + 'blocks.html?cat=fin" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="财报分析深度全集" data-sh-en="Financial Analysis Hub">财报分析深度全集</span><span class="sh-dd-desc" data-sh-zh="直达 149 份财报拆解与自由现金流估值页面" data-sh-en="149 uploaded financial &amp; FCF valuation breakdowns">直达 149 份财报拆解与自由现金流估值页面</span></span>' +
            '</a>' +
            '<a href="' + base + 'reports/drv_cost_01.html" class="sh-dd-item">' +
              '<span class="sh-dd-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 12h12"/></svg></span>' +
              '<span class="sh-dd-text"><span class="sh-dd-title" data-sh-zh="Costco FY2026 财报拆解" data-sh-en="Costco FY2026 Deep Dive">Costco FY2026 财报拆解</span><span class="sh-dd-desc" data-sh-zh="$303.15B 全产品与服务 12 大板块深度研报中枢" data-sh-en="$303.15B 12-segment financial &amp; product hub">$303.15B 全产品与服务 12 大板块深度研报中枢</span></span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</nav>' +

      '<div class="sh-actions">' +
        searchHtml +
        langHtml +
        '<button type="button" class="sh-mobile-btn" id="sh-mobile-search" aria-label="搜索研报">' + SEARCH_SVG + '</button>' +
        '<button type="button" class="sh-mobile-btn" id="sh-menu-open" aria-label="打开导航菜单">' + MENU_SVG + '</button>' +
      '</div>' +
    '</div>' +
    compatStubs;

  function mountOverlays() {
    var rows = [
      [base + 'index.html', '首页', 'Home', '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/>'],
      [base + 'blocks.html', '研报库', 'Blocks', '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 12h12"/>'],
      [base + 'reports/drv_google_09.html', '谷歌 12 款核心产品中枢', 'Google 12 Products Hub', '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/>'],
      [base + 'reports/Google_20_Senior_Executives.single.html', '谷歌 20 大高管图谱', 'Google 20 Executives', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'],
      [base + 'reports/On_11_Blockbuster_Products.html', '昂跑 11 大爆款拆解', 'On Holding 11 Products', '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>'],
      [base + 'reports/Altria_Corporate_Culture_Analysis.html', '奥驰亚企业文化', 'Altria Culture', '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'],
      [base + 'reports/steve_jobs_1955_2011_15.html', '史蒂夫·乔布斯专论', 'Steve Jobs Monograph', '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'],
      [base + 'reports/drv_cost_01.html', 'Costco FY2026 财报', 'Costco FY2026 Report', '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>'],
      [base + 'reports/drv_buffett_10.html', '巴菲特财报洞察', 'Buffett Financials', '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>']
    ];
    var fsMenu = document.createElement('div');
    fsMenu.className = 'sh-fs-menu';
    fsMenu.id = 'sh-fs-menu';
    fsMenu.setAttribute('role', 'dialog');
    fsMenu.setAttribute('aria-modal', 'true');
    fsMenu.setAttribute('aria-hidden', 'true');
    fsMenu.innerHTML = '' +
      '<div class="sh-fs-top">' +
        '<a href="' + base + 'index.html" class="sh-brand">' +
          '<span class="sh-brand-mark" aria-hidden="true">' + LOGO_SVG + '</span>' +
          '<span class="sh-brand-name brand-name" data-sh-zh="王安安" data-sh-en="Anan">王安安</span>' +
        '</a>' +
        '<div class="sh-fs-top-right">' +
          '<button type="button" class="sh-lang-btn" id="sh-fs-lang-toggle">EN</button>' +
          '<button type="button" class="sh-fs-close" id="sh-menu-close" aria-label="关闭导航菜单">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="sh-fs-body">' +
        rows.map(function (r) {
          return '<a href="' + r[0] + '" class="sh-fs-row">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + r[3] + '</svg>' +
            '<span data-sh-zh="' + r[1] + '" data-sh-en="' + r[2] + '">' + r[1] + '</span>' +
            ARROW_NE +
          '</a>';
        }).join('') +
      '</div>' +
      '<div class="sh-fs-foot">' +
        '<a href="https://github.com/antuotuo3000/Anan" target="_blank" rel="noopener" aria-label="GitHub" class="sh-fs-gh">' +
          '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1-.07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" fill="currentColor"/></svg>' +
        '</a>' +
        '<p class="sh-fs-copy">© 2026 王安安数据中心.<br>All rights reserved.</p>' +
      '</div>';
    document.body.appendChild(fsMenu);

    var FALLBACK_ITEMS = [
      { zh: '史蒂夫·乔布斯 (1955–2011) 深度商业研究报告', en: 'Steve Jobs (1955–2011) Strategic Monograph', sub: 'Apple · steve_jobs_1955_2011_15.html', kw: 'apple aapl jobs 苹果 乔布斯', href: base + 'reports/steve_jobs_1955_2011_15.html' },
      { zh: 'Alphabet & Google 20 大核心高管全景研报', en: 'Alphabet & Google 20 Senior Executives', sub: 'Google · Google_20_Senior_Executives.single.html', kw: 'google googl alphabet 谷歌 高管', href: base + 'reports/Google_20_Senior_Executives.single.html' },
      { zh: '昂跑 On Holding 11 大核心爆款产品研报', en: 'On Holding 11 Blockbuster Products', sub: 'On Holding · On_11_Blockbuster_Products.html', kw: 'on onon 昂跑 产品 爆款', href: base + 'reports/On_11_Blockbuster_Products.html' },
      { zh: '奥驰亚 Altria 企业文化与组织架构研报', en: 'Altria Corporate Culture & Organization', sub: 'Altria · Altria_Corporate_Culture_Analysis.html', kw: 'altria mo 奥驰亚 文化 股息', href: base + 'reports/Altria_Corporate_Culture_Analysis.html' },
      { zh: '研报库 · 全部研究分类与公司/名人模块', en: 'Research Blocks · All Categories & Entities', sub: 'blocks.html', kw: 'blocks 研报库 分类 公司 巴菲特 芒格 格雷厄姆 段永平 李录 林奇 马斯克', href: base + 'blocks.html' }
    ];

    var TEN_YEAR_FILES = {
      'drv_aapl_08.html':1,'drv_abt_07.html':1,'drv_adea_05.html':1,'drv_amat_07.html':1,'drv_amgn_05.html':1,
      'drv_ant_08.html':1,'drv_arm_07.html':1,'drv_asml_07.html':1,'drv_asx_03.html':1,'drv_avgo_06.html':1,
      'drv_birk_08.html':1,'drv_bit_03.html':1,'drv_brk_03.html':1,'drv_cbrs_03.html':1,'drv_ccoey_02.html':1,
      'drv_cdns_03.html':1,'drv_chubb_03.html':1,'drv_chwy_06.html':1,'drv_cost_03.html':1,'drv_crcl_06.html':1,
      'drv_crdo_02.html':1,'drv_crox_02.html':1,'drv_crwv_03.html':1,'drv_csco_03.html':1,'drv_cvs_03.html':1,
      'drv_deck_02.html':1,'drv_google_12.html':1,'drv_grvy_03.html':1,'drv_ibm_02.html':1,'drv_intel_03.html':1,
      'drv_jnj_03.html':1,'drv_klac_03.html':1,'drv_ko_02.html':1,'drv_len_03.html':1,'drv_lite_03.html':1,
      'drv_lrcx_02.html':1,'drv_mcd_03.html':1,'drv_mchp_03.html':1,'drv_meituan_19.html':1,'drv_meta_13.html':1,
      'drv_moutai_07.html':1,'drv_mrvl_03.html':1,'drv_msft_11.html':1,'drv_msft_12.html':1,'drv_nflx_11.html':1,
      'drv_ntdoy_04.html':1,'drv_nvda_05.html':1,'drv_nxpi_02.html':1,'drv_on_06.html':1,'drv_onsemi_02.html':1,
      'drv_orcl_06.html':1,'drv_pg_02.html':1,'drv_pm_03.html':1,'drv_rblx_09.html':1,'drv_rklb_13.html':1,
      'drv_skhy_02.html':1,'drv_smfg_03.html':1,'drv_sndk_03.html':1,'drv_snps_03.html':1,'drv_sony_03.html':1,
      'drv_stx_02.html':1,'drv_telwy_03.html':1,'drv_tem_03.html':1,'drv_ter_02.html':1,'drv_tsla_07.html':1,
      'drv_tsmc_03.html':1,'drv_ttwo_16.html':1,'drv_txn_02.html':1,'drv_ui_07.html':1,'drv_vrsn_07.html':1,
      'drv_wdc_07.html':1
    };

    function getSearchItems() {
      var cat = window.ANAN_REPORTS_CATALOG;
      if (cat && Array.isArray(cat.reports) && cat.reports.length) {
        var entityMap = {};
        (cat.entities || []).forEach(function (e) { entityMap[e.id] = e; });
        var list = cat.reports.map(function (r) {
          var ent = entityMap[r.entity] || {};
          var is10Y = !!TEN_YEAR_FILES[r.file];
          return {
            zh: r.zhTitle,
            en: r.enTitle,
            sub: (ent.ticker ? ent.ticker + ' · ' : '') + (ent.zh || r.entity) + ' · ' + r.file,
            kw: (ent.zh || '') + ' ' + (ent.en || '') + ' ' + (ent.ticker || '') + ' ' + r.entity + ' ' + r.file + (is10Y ? ' 十年财报 10年财报 10y financials' : ''),
            href: base + 'reports/' + r.file,
            is10Y: is10Y
          };
        });
        list.push({ zh: '研报库 · 全部研究分类与公司/名人模块', en: 'Research Blocks · All Categories & Entities', sub: 'blocks.html', kw: 'blocks 研报库', href: base + 'blocks.html', is10Y: false });
        return list;
      }
      return FALLBACK_ITEMS;
    }

    var cmdBack = document.createElement('div');
    cmdBack.className = 'sh-cmd-backdrop';
    cmdBack.id = 'sh-cmd-backdrop';
    cmdBack.innerHTML = '' +
      '<div class="sh-cmd-dialog">' +
        '<div class="sh-cmd-bar">' +
          SEARCH_SVG +
          '<input type="search" id="sh-cmd-input" class="sh-cmd-input" placeholder="搜索研报、公司、投资大师…" autocomplete="off" />' +
          '<button type="button" class="sh-cmd-close" id="sh-cmd-close">取消</button>' +
        '</div>' +
        '<div class="sh-cmd-list" id="sh-cmd-list"></div>' +
      '</div>';
    document.body.appendChild(cmdBack);

    function collectPageChapters() {
      if (!isReport) return [];
      var out = [];
      document.querySelectorAll('#tocNavList a[href^="#"]').forEach(function (a) {
        var text = (a.textContent || '').replace(/\s+/g, ' ').trim();
        var href = a.getAttribute('href');
        if (text && href) out.push({ text: text, href: href });
      });
      return out;
    }

    function renderSearch(q) {
      var en = isEn();
      var term = (q || '').trim().toLowerCase();
      var listEl = document.getElementById('sh-cmd-list');
      if (!listEl) return;

      var html = '';
      var chapters = collectPageChapters().filter(function (c) {
        return !term || c.text.toLowerCase().indexOf(term) !== -1;
      });
      if (chapters.length) {
        html += '<div class="sh-cmd-group">' + (en ? 'Current Report Chapters' : '本报告章节目录') + '</div>';
        html += chapters.map(function (c) {
          return '<a class="sh-cmd-item" data-sh-anchor="1" href="' + c.href + '"><span>' + c.text + '</span>' + ARROW_NE + '</a>';
        }).join('');
      }

      var items = getSearchItems();
      var hits = items.filter(function (it) {
        if (!term) return it.is10Y;
        return (it.zh + ' ' + it.en + ' ' + it.kw + ' ' + it.sub).toLowerCase().indexOf(term) !== -1;
      }).sort(function (a, b) {
        return (b.is10Y ? 1 : 0) - (a.is10Y ? 1 : 0);
      }).slice(0, term ? 30 : 12);
      if (hits.length) {
        html += '<div class="sh-cmd-group">' + (term ? (en ? 'Matching Reports' : '匹配研报与导航') : (en ? '10-Year Financial Monographs' : '十年财报全景中枢')) + '</div>';
        html += hits.map(function (it) {
          var badge = it.is10Y ? '<span class="sh-tag-10y">' + (en ? '10Y Fin' : '十年财报') + '</span>' : '';
          var cls = it.is10Y ? 'sh-cmd-item sh-cmd-item-10y' : 'sh-cmd-item';
          return '<a class="' + cls + '" href="' + it.href + '"><span class="sh-cmd-main">' + (en ? it.en : it.zh) + '<small>' + it.sub + '</small></span><span class="sh-cmd-right">' + badge + ARROW_NE + '</span></a>';
        }).join('');
      }

      if (!html) {
        html = '<div style="padding:18px;text-align:center;color:var(--sh-text-soft);font-size:.85rem;">' + (en ? 'No matching reports.' : '未找到匹配研报或章节') + '</div>';
      }
      listEl.innerHTML = html;
    }

    function setSearch(open) {
      cmdBack.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        var inp = document.getElementById('sh-cmd-input');
        if (inp) {
          inp.placeholder = isEn() ? 'Search reports, companies, investors…' : '搜索研报、公司、投资大师…';
          inp.value = '';
          renderSearch('');
          setTimeout(function () { inp.focus(); }, 40);
        }
        var cls = document.getElementById('sh-cmd-close');
        if (cls) cls.textContent = isEn() ? 'Close' : '取消';
      }
    }

    function setMenu(open) {
      fsMenu.classList.toggle('is-open', open);
      fsMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    function syncUI() {
      var en = isEn();
      document.querySelectorAll('[data-sh-zh]').forEach(function (el) {
        el.textContent = en ? el.getAttribute('data-sh-en') : el.getAttribute('data-sh-zh');
      });
      var zhB = document.getElementById('langZhBtn');
      var enB = document.getElementById('langEnBtn');
      if (zhB) {
        zhB.textContent = '中';
        zhB.classList.toggle('active', !en);
      }
      if (enB) {
        enB.textContent = 'EN';
        enB.classList.toggle('active', en);
      }

      var label = en ? '中' : 'EN';
      var lBtn = document.getElementById('sh-lang-toggle');
      var fsLBtn = document.getElementById('sh-fs-lang-toggle');
      if (lBtn) lBtn.textContent = label;
      if (fsLBtn) fsLBtn.textContent = label;
    }

    var userInteracted = false;
    var suppressLangClick = false;

    function applyLangState(next, persist) {
      if (next !== 'en' && next !== 'zh') return;
      var legacyZh = document.getElementById('langZh');
      var legacyEn = document.getElementById('langEn');
      var zhB = document.getElementById('langZhBtn');
      var enB = document.getElementById('langEnBtn');
      suppressLangClick = true;
      try {
        if (legacyZh && legacyEn) {
          (next === 'en' ? legacyEn : legacyZh).click();
        } else if (zhB && enB) {
          (next === 'en' ? enB : zhB).click();
        }
      } finally {
        suppressLangClick = false;
      }
      document.documentElement.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
      document.documentElement.setAttribute('data-lang', next);
      if (persist !== false && !isPreview) safeSet('anan_lang', next);
      window.dispatchEvent(new CustomEvent('anan:langchange', { detail: { lang: next } }));
      setTimeout(function () {
        document.documentElement.setAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
        document.documentElement.setAttribute('data-lang', next);
        syncUI();
        renderSeriesCollection();
        syncUnifiedFooter();
      }, 20);
    }

    function toggleLang() {
      userInteracted = true;
      applyLangState(isEn() ? 'zh' : 'en', true);
    }

    // Persist and unify clicking #langZhBtn / #langEnBtn on ALL report pages (Template A & Template B)
    var rZh = document.getElementById('langZhBtn');
    var rEn = document.getElementById('langEnBtn');
    if (rZh) {
      rZh.addEventListener('click', function () {
        if (suppressLangClick) return;
        userInteracted = true;
        var leg = document.getElementById('langZh');
        if (leg) leg.click();
        document.documentElement.setAttribute('lang', 'zh-CN');
        document.documentElement.setAttribute('data-lang', 'zh');
        if (!isPreview) safeSet('anan_lang', 'zh');
        window.dispatchEvent(new CustomEvent('anan:langchange', { detail: { lang: 'zh' } }));
        setTimeout(function () { syncUI(); renderSeriesCollection(); syncUnifiedFooter(); }, 20);
      });
    }
    if (rEn) {
      rEn.addEventListener('click', function () {
        if (suppressLangClick) return;
        userInteracted = true;
        var leg = document.getElementById('langEn');
        if (leg) leg.click();
        document.documentElement.setAttribute('lang', 'en');
        document.documentElement.setAttribute('data-lang', 'en');
        if (!isPreview) safeSet('anan_lang', 'en');
        window.dispatchEvent(new CustomEvent('anan:langchange', { detail: { lang: 'en' } }));
        setTimeout(function () { syncUI(); renderSeriesCollection(); syncUnifiedFooter(); }, 20);
      });
    }

    function applyThemeState(next) {
      if (next !== 'dark' && next !== 'light' && next !== 'paper') return;
      var muiScheme = next === 'dark' ? 'dark' : 'light';
      var lightB = document.getElementById('sideThemeLightBtn') || document.getElementById('sideLightBtn');
      var darkB = document.getElementById('sideThemeDarkBtn') || document.getElementById('sideDarkBtn');
      var singleB = document.getElementById('btnTheme') || document.getElementById('themeToggle') || document.getElementById('themeToggleBtn') || document.getElementById('appbarThemeBtn');
      if (next === 'dark' || next === 'light') {
        if (lightB && darkB) {
          (next === 'dark' ? darkB : lightB).click();
        } else if (singleB && (isDark() !== (next === 'dark'))) {
          singleB.click();
        }
      }
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.setAttribute('data-mui-color-scheme', muiScheme);
      if (!isPreview) {
        safeSet('anan_theme', muiScheme);
        safeSet('mui-mode', muiScheme);
      }
      setTimeout(function () {
        if ((document.documentElement.getAttribute('data-theme') || 'light') !== next) {
          document.documentElement.setAttribute('data-theme', next);
        }
        document.documentElement.setAttribute('data-mui-color-scheme', muiScheme);
        window.dispatchEvent(new CustomEvent('anan:themechange', { detail: { theme: next } }));
        syncUI();
        syncUnifiedFooter();
      }, 20);
    }

    // Unified Sidebar Toggle: handles Template B natively + desktop collapse fallback for templates that only toggle mobile .open
    var sideToggleBtn = document.getElementById('sidebarToggleBtn');
    if (sideToggleBtn) {
      var isTemplateB = !!(document.getElementById('btnToggleSidebar') || document.getElementById('sidebarToggle'));
      var bd = document.getElementById('portalDetailBackdrop') || document.getElementById('drawerBackdrop');
      if (!bd) {
        bd = document.createElement('div');
        bd.id = 'portalDetailBackdrop';
        document.body.appendChild(bd);
      }
      bd.addEventListener('click', function () {
        document.body.classList.remove('portal-detail-drawer', 'drawer-open');
        var sb = document.getElementById('muiSidebar');
        if (sb) sb.classList.remove('open');
      });
      sideToggleBtn.addEventListener('click', function () {
        var beforeAttr = document.documentElement.getAttribute('data-sidebar-collapsed');
        var beforeBody = document.body.classList.contains('sidebar-collapsed');
        if (window.innerWidth <= 1080) {
          var willOpen = !document.body.classList.contains('portal-detail-drawer');
          document.body.classList.toggle('portal-detail-drawer', willOpen);
          document.body.classList.toggle('drawer-open', willOpen);
          var sb = document.getElementById('muiSidebar');
          if (sb) sb.classList.toggle('open', willOpen);
          return;
        }
        if (isTemplateB) {
          var c = beforeAttr === '1';
          if (c) { document.documentElement.removeAttribute('data-sidebar-collapsed'); document.body.classList.remove('sidebar-collapsed'); }
          else { document.documentElement.setAttribute('data-sidebar-collapsed', '1'); document.body.classList.add('sidebar-collapsed'); }
          setTimeout(syncReportWidth, 40);
          return;
        }
        // Fallback for Template A pages whose own click handler only toggles mobile drawer
        setTimeout(function () {
          var afterAttr = document.documentElement.getAttribute('data-sidebar-collapsed');
          var afterBody = document.body.classList.contains('sidebar-collapsed');
          if (afterAttr === beforeAttr && afterBody === beforeBody) {
            var c = afterAttr === '1';
            if (c) { document.documentElement.removeAttribute('data-sidebar-collapsed'); document.body.classList.remove('sidebar-collapsed'); }
            else { document.documentElement.setAttribute('data-sidebar-collapsed', '1'); document.body.classList.add('sidebar-collapsed'); }
            setTimeout(syncReportWidth, 40);
          }
        }, 0);
      });
    }

    var lBtn = document.getElementById('sh-lang-toggle');
    if (lBtn) lBtn.addEventListener('click', toggleLang);
    var fsLBtn = document.getElementById('sh-fs-lang-toggle');
    if (fsLBtn) fsLBtn.addEventListener('click', toggleLang);

    var openSearch = document.getElementById('sh-open-search');
    if (openSearch) openSearch.addEventListener('click', function () { setSearch(true); });
    var mobSearch = document.getElementById('sh-mobile-search');
    if (mobSearch) mobSearch.addEventListener('click', function () { setSearch(true); });
    var closeSearch = document.getElementById('sh-cmd-close');
    if (closeSearch) closeSearch.addEventListener('click', function () { setSearch(false); });
    cmdBack.addEventListener('click', function (e) {
      if (e.target === cmdBack) { setSearch(false); return; }
      if (e.target.closest('[data-sh-anchor]')) setSearch(false);
    });
    var cmdInp = document.getElementById('sh-cmd-input');
    if (cmdInp) cmdInp.addEventListener('input', function (e) { renderSearch(e.target.value); });

    var openBtn = document.getElementById('sh-menu-open');
    var closeBtn = document.getElementById('sh-menu-close');
    if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setMenu(false); setSearch(false); document.body.classList.remove('portal-detail-drawer'); }
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) &&
          !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || '')) {
        e.preventDefault();
        setSearch(true);
      }
    });

    host.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sh-dd]');
      if (btn) {
        e.preventDefault();
        var item = btn.closest('.sh-nav-item');
        var wasOpen = item.classList.contains('is-open');
        host.querySelectorAll('.sh-nav-item.is-open').forEach(function (n) { n.classList.remove('is-open'); });
        if (!wasOpen) item.classList.add('is-open');
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#anan-site-header .sh-nav-item')) {
        host.querySelectorAll('.sh-nav-item.is-open').forEach(function (n) { n.classList.remove('is-open'); });
      }
    });

    // Scroll-spy for unified #tocNavList
    if (isReport) {
      var tocLinks = [].slice.call(document.querySelectorAll('#tocNavList a[href^="#"]'));
      if (tocLinks.length && 'IntersectionObserver' in window) {
        var secs = tocLinks.map(function (a) {
          return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
        }).filter(function (x) { return x.el; });
        if (secs.length) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (ent) {
              if (ent.isIntersecting) {
                tocLinks.forEach(function (a) { a.classList.remove('active'); });
                var match = secs.find(function (x) { return x.el === ent.target; });
                if (match) match.a.classList.add('active');
              }
            });
          }, { rootMargin: '-18% 0px -65% 0px', threshold: 0 });
          secs.forEach(function (x) { io.observe(x.el); });
        }
      }
    }

    function syncReportWidth() {
      if (!isReport || window.innerWidth <= 720) {
        host.style.removeProperty('--sh-max-w');
        return;
      }
      var shell = document.querySelector('.layout-shell, .shell');
      if (!shell) return;
      var cs = window.getComputedStyle(shell);
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      var w = Math.round(shell.getBoundingClientRect().width - padL - padR);
      if (w > 400) host.style.setProperty('--sh-max-w', w + 'px');
    }

    // 5-Column Numbered Series Collection Widget inside #muiSidebar (#companySubfolderHub)
    function parseCnNum(s) {
      var map = { '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
      if (!s) return 0;
      if (s === '十') return 10;
      var idx = s.indexOf('十');
      if (idx !== -1) {
        var left = idx === 0 ? 1 : (map[s.slice(0, idx)] || 0);
        var right = idx === s.length - 1 ? 0 : (map[s.slice(idx + 1)] || 0);
        return left * 10 + right;
      }
      var n = 0;
      for (var i = 0; i < s.length; i++) n = n * 10 + (map[s[i]] || 0);
      return n;
    }

    function extractVolOrder(rep) {
      var t = (rep.zhTitle || '') + ' ' + (rep.enTitle || '') + ' ' + (rep.file || '');
      var m = t.match(/第\s*(\d+)\s*卷|Vol\.?\s*(\d+)/i);
      if (m) return parseInt(m[1] || m[2], 10);
      var cm = (rep.zhTitle || '').match(/第([一二三四五六七八九十零]+)卷/);
      if (cm) return parseCnNum(cm[1]);
      return 9999;
    }

    function escapeSeriesHtml(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    var currentSeriesId = null;

    function renderSeriesCollection() {
      if (!isReport) return;
      var hub = document.getElementById('companySubfolderHub');
      var cat = window.ANAN_REPORTS_CATALOG;
      if (!hub || !cat || !Array.isArray(cat.reports)) return;

      var fname = curFile === 'steve-jobs.html' ? 'steve_jobs_1955_2011_15.html' : curFile;
      var curRep = cat.reports.find(function (r) { return r.file === fname; });
      if (!curRep) return;

      var ent = (cat.entities || []).find(function (e) { return e.id === curRep.entity; }) || { id: curRep.entity, zh: curRep.entity, en: curRep.entity };
      var catMap = {};
      (cat.cats || []).forEach(function (c) { catMap[c.id] = c; });

      var allList = cat.reports.filter(function (r) { return r.entity === curRep.entity; }).slice();
      var seriesMap = {};
      var seriesOrder = [];
      allList.forEach(function (r) {
        var sid = r.seriesId || '__default__';
        if (!seriesMap[sid]) {
          seriesMap[sid] = {
            id: sid,
            zh: r.seriesZh || '系列总览',
            en: r.seriesEn || 'Series',
            items: []
          };
          seriesOrder.push(sid);
        }
        seriesMap[sid].items.push(r);
      });
      seriesOrder.forEach(function (sid) {
        seriesMap[sid].items.sort(function (a, b) {
          var oa = extractVolOrder(a), ob = extractVolOrder(b);
          if (oa !== ob) return oa - ob;
          return (a.file || '').toLowerCase().localeCompare((b.file || '').toLowerCase(), 'en');
        });
      });

      var hasMultiSeries = seriesOrder.length > 1;
      if (!currentSeriesId || !seriesMap[currentSeriesId]) {
        currentSeriesId = curRep.seriesId || seriesOrder[0] || '__default__';
      }
      var en = isEn();
      var prefix = inReports ? './' : './reports/';
      var allTotal = allList.length;

      function formatCaption(rep) {
        var title = en ? (rep.enTitle || rep.zhTitle) : rep.zhTitle;
        var catNames = (rep.cats || []).map(function (id) {
          return catMap[id] ? (en ? catMap[id].en : catMap[id].zh) : id;
        }).join(' · ');
        return en
          ? ('Active: ' + title + (catNames ? ' (' + catNames + ').' : '.'))
          : ('当前激活：' + title + (catNames ? '（' + catNames + '）。' : '。'));
      }

      function paintSeries(sid, force) {
        var grp = seriesMap[sid] || seriesMap[seriesOrder[0]];
        var list = grp ? grp.items : allList;
        var total = list.length;
        var isCurSeries = list.some(function (r) { return r.file === curRep.file; });
        var defaultCaption = isCurSeries
          ? formatCaption(curRep)
          : (en
            ? ('Theme: ' + grp.en + ' (' + total + ' reports) — hover or click a tile.')
            : ('主题：' + grp.zh + '（共 ' + total + ' 篇）— 悬停预览，点击直达。'));

        var renderKey = (en ? 'en' : 'zh') + '|' + (grp ? grp.id : sid);
        hub.setAttribute('data-default-cap', defaultCaption);
        if (!force && hub.getAttribute('data-series-rendered') === renderKey && hub.querySelector('.co-series-grid')) {
          return;
        }

        var tilesHtml = list.map(function (rep, idx) {
          var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
          var isAct = rep.file === curRep.file;
          var href = isAct ? '#' : (prefix + rep.file);
          var cap = escapeSeriesHtml(formatCaption(rep));
          var tip = escapeSeriesHtml(en ? (rep.enTitle || rep.zhTitle) : rep.zhTitle);
          return '<a class="co-series-num' + (isAct ? ' is-active' : '') + '" href="' + href + '" title="' + tip + '" data-cap="' + cap + '"' + (isAct ? ' aria-current="page"' : '') + '>' + num + '</a>';
        }).join('');

        var tabsHtml = hasMultiSeries
          ? ('<div class="co-series-tabs" role="tablist">' + seriesOrder.map(function (id) {
              var g = seriesMap[id];
              return '<button type="button" class="co-series-tab' + (id === sid ? ' is-active' : '') + '" data-series-tab="' + escapeSeriesHtml(id) + '">' +
                escapeSeriesHtml(en ? g.en : g.zh) + ' <span class="co-tab-cnt">' + g.items.length + '</span></button>';
            }).join('') + '</div>')
          : '';

        var headTitle = hasMultiSeries
          ? (en ? (ent.en + ' · ' + grp.en) : (ent.zh + ' · ' + grp.zh))
          : (en ? (ent.en + ' · Series') : (ent.zh + ' · 系列总览'));

        hub.innerHTML = '' +
          '<div class="co-series-head">' +
            '<span class="co-series-title">' + escapeSeriesHtml(headTitle) + '</span>' +
            '<span class="co-series-pill">' + total + '/' + total + ' ALL LIVE</span>' +
          '</div>' +
          tabsHtml +
          '<div class="co-series-grid">' + tilesHtml + '</div>' +
          '<div class="co-series-caption" id="co-series-cap">' + escapeSeriesHtml(defaultCaption) + '</div>' +
          '<div class="co-series-foot">' +
            '<a href="' + base + 'index.html" class="co-series-link">' + (en ? '← Home' : '← 首页') + '</a>' +
            '<a href="' + base + 'google-executives.html?company=' + encodeURIComponent(ent.id) + '" class="co-series-link">' + (en ? ('All ' + allTotal + ' Reports →') : ('全部 ' + allTotal + ' 份目录 →')) + '</a>' +
          '</div>';
        hub.setAttribute('data-series-rendered', renderKey);
      }

      if (hub.getAttribute('data-series-bound') !== '1') {
        hub.setAttribute('data-series-bound', '1');
        hub.addEventListener('mouseover', function (e) {
          var a = e.target && e.target.closest ? e.target.closest('.co-series-num') : null;
          var capEl = document.getElementById('co-series-cap');
          if (a && capEl && a.getAttribute('data-cap')) {
            capEl.textContent = a.getAttribute('data-cap');
          }
        });
        hub.addEventListener('mouseout', function (e) {
          var fromGrid = e.target && e.target.closest ? e.target.closest('.co-series-grid') : null;
          var toGrid = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('.co-series-grid') : null;
          if (fromGrid && !toGrid) {
            var capEl = document.getElementById('co-series-cap');
            var defCap = hub.getAttribute('data-default-cap');
            if (capEl && defCap) capEl.textContent = defCap;
          }
        });
        hub.addEventListener('click', function (e) {
          var btn = e.target && e.target.closest ? e.target.closest('[data-series-tab]') : null;
          if (!btn || !hub.contains(btn)) return;
          currentSeriesId = btn.getAttribute('data-series-tab');
          paintSeries(currentSeriesId, true);
        });
      }

      paintSeries(currentSeriesId, false);
    }

    var ANAN_EXTERNAL_LINKS = [
      {
        zh: '科技巨头',
        en: 'Big Tech',
        items: [
          { zh: '苹果 Apple', en: 'Apple', href: 'google-executives.html?company=apple' },
          { zh: '谷歌 Google', en: 'Google', href: 'google-executives.html?company=google' },
          { zh: '微软 Microsoft', en: 'Microsoft', href: 'google-executives.html?company=msft' },
          { zh: 'Meta', en: 'Meta', href: 'google-executives.html?company=meta' },
          { zh: '亚马逊 Amazon', en: 'Amazon', href: 'google-executives.html?company=amzn' },
          { zh: '奈飞 Netflix', en: 'Netflix', href: 'google-executives.html?company=nflx' },
          { zh: '特斯拉 Tesla', en: 'Tesla', href: 'google-executives.html?company=tsla' },
          { zh: 'OpenAI', en: 'OpenAI', href: 'google-executives.html?company=openai' },
          { zh: '甲骨文 Oracle', en: 'Oracle', href: 'google-executives.html?company=orcl' },
          { zh: '思爱普 SAP', en: 'SAP SE', href: 'google-executives.html?company=sap' }
        ]
      },
      {
        zh: '芯片与硬科技',
        en: 'Chips & Deep Tech',
        items: [
          { zh: '英伟达 NVIDIA', en: 'NVIDIA', href: 'google-executives.html?company=nvda' },
          { zh: '阿斯麦 ASML', en: 'ASML', href: 'google-executives.html?company=asml' },
          { zh: '台积电 TSMC', en: 'TSMC', href: 'google-executives.html?company=tsmc' },
          { zh: '博通 Broadcom', en: 'Broadcom', href: 'google-executives.html?company=avgo' },
          { zh: 'Arm', en: 'Arm', href: 'google-executives.html?company=arm' },
          { zh: 'SpaceX', en: 'SpaceX', href: 'google-executives.html?company=spcx' },
          { zh: '火箭实验室', en: 'Rocket Lab', href: 'google-executives.html?company=rklb' },
          { zh: '软银集团 SoftBank', en: 'SoftBank Group', href: 'google-executives.html?company=sftby' }
        ]
      },
      {
        zh: '消费与互联网',
        en: 'Consumer & Internet',
        items: [
          { zh: '美团', en: 'Meituan', href: 'google-executives.html?company=meituan' },
          { zh: '拼多多', en: 'PDD Holdings', href: 'google-executives.html?company=pdd' },
          { zh: '贵州茅台', en: 'Kweichow Moutai', href: 'google-executives.html?company=moutai' },
          { zh: '昂跑 On', en: 'On Holding', href: 'google-executives.html?company=on' },
          { zh: '勃肯 Birkenstock', en: 'Birkenstock', href: 'google-executives.html?company=birk' },
          { zh: '开市客 Costco', en: 'Costco', href: 'google-executives.html?company=cost' },
          { zh: '奥驰亚 Altria', en: 'Altria', href: 'google-executives.html?company=altria' },
          { zh: 'Take-Two', en: 'Take-Two', href: 'google-executives.html?company=ttwo' },
          { zh: '标普500 ETF (SPY)', en: 'SPDR S&P 500 (SPY)', href: 'google-executives.html?company=spy' }
        ]
      },
      {
        zh: '投资大师与领袖',
        en: 'Masters & Founders',
        items: [
          { zh: '段永平', en: 'Duan Yongping', href: 'google-executives.html?company=duan' },
          { zh: '沃伦·巴菲特', en: 'Warren Buffett', href: 'google-executives.html?company=buffett' },
          { zh: '查理·芒格', en: 'Charlie Munger', href: 'google-executives.html?company=munger' },
          { zh: '彼得·林奇', en: 'Peter Lynch', href: 'google-executives.html?company=lynch' },
          { zh: '李录', en: 'Li Lu', href: 'google-executives.html?company=lilu' },
          { zh: '本杰明·格雷厄姆', en: 'Benjamin Graham', href: 'google-executives.html?company=graham' },
          { zh: '史蒂夫·乔布斯', en: 'Steve Jobs', href: 'google-executives.html?company=jobs' },
          { zh: '埃隆·马斯克', en: 'Elon Musk', href: 'google-executives.html?company=musk' }
        ]
      },
      {
        zh: '研究维度',
        en: 'Research Hub',
        items: [
          { zh: '全部研报库', en: 'All Blocks', href: 'blocks.html' },
          { zh: '商业模式', en: 'Business Model', href: 'blocks.html?cat=biz' },
          { zh: '产品与服务', en: 'Products & Services', href: 'blocks.html?cat=prod' },
          { zh: '高管与董事', en: 'Executives & Directors', href: 'blocks.html?cat=exec' },
          { zh: '企业文化', en: 'Corporate Culture', href: 'blocks.html?cat=culture' },
          { zh: '财报分析', en: 'Financial Analysis', href: 'blocks.html?cat=fin' },
          { zh: '知名投资人', en: 'Famous Investors', href: 'blocks.html?cat=investor' }
        ]
      }
    ];

    function shouldMountExternalLinks() {
      return !isReport && !inReports && !isPreview;
    }

    var EXT_CHEV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

    function buildExternalLinksNav(en) {
      var colsHtml = ANAN_EXTERNAL_LINKS.map(function (col, idx) {
        var isOpen = idx === 0;
        var vline = idx > 0 ? '<span class="anan-ext-vline" aria-hidden="true"></span>' : '';
        var linksHtml = col.items.map(function (item) {
          var isExt = /^https?:\/\//.test(item.href);
          var fullHref = isExt ? item.href : (base + item.href);
          var extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
          return '<li><a class="anan-ext-link" href="' + fullHref + '"' + extAttrs + '>' +
            '<span data-ext-zh="' + item.zh + '" data-ext-en="' + item.en + '">' + (en ? item.en : item.zh) + '</span>' +
          '</a></li>';
        }).join('');
        return '<div class="anan-ext-col' + (isOpen ? ' is-open' : '') + '">' +
          vline +
          '<button type="button" class="anan-ext-trigger" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
            '<span data-ext-zh="' + col.zh + '" data-ext-en="' + col.en + '">' + (en ? col.en : col.zh) + '</span>' +
            '<span class="anan-ext-chev" aria-hidden="true">' + EXT_CHEV_SVG + '</span>' +
          '</button>' +
          '<div class="anan-ext-panel"><div class="anan-ext-panel-inner">' +
            '<ul class="anan-ext-list">' + linksHtml + '</ul>' +
          '</div></div>' +
        '</div>';
      }).join('');
      return '<nav class="anan-ext-links" aria-label="' + (en ? 'Companies & Research Directory' : '公司与研究目录') + '" data-ext-aria-zh="公司与研究目录" data-ext-aria-en="Companies & Research Directory">' +
        '<div class="anan-ext-grid">' + colsHtml + '</div>' +
      '</nav>';
    }

    function bindExternalLinksAccordion() {
      var nav = document.querySelector('.anan-ext-links');
      if (!nav || nav.getAttribute('data-acc-bound') === '1') return;
      nav.setAttribute('data-acc-bound', '1');
      nav.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('.anan-ext-trigger') : null;
        if (!btn || !nav.contains(btn)) return;
        if (window.innerWidth > 720) return;
        var col = btn.closest('.anan-ext-col');
        if (!col) return;
        var willOpen = !col.classList.contains('is-open');
        nav.querySelectorAll('.anan-ext-col').forEach(function (c) {
          c.classList.remove('is-open');
          var t = c.querySelector('.anan-ext-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          col.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    function mountPortalExternalLinks() {
      if (!shouldMountExternalLinks()) return;
      if (document.querySelector('.anan-ext-links')) {
        bindExternalLinksAccordion();
        return;
      }
      var en = isEn();
      var mountSlot = document.getElementById('anan-ext-links-mount');
      if (mountSlot) {
        mountSlot.innerHTML = buildExternalLinksNav(en);
        bindExternalLinksAccordion();
        return;
      }
      var footerInner = document.querySelector('footer .footer-inner');
      if (footerInner) {
        var wrap = document.createElement('div');
        wrap.innerHTML = '<div class="footer-ruler-line" aria-hidden="true"></div>' + buildExternalLinksNav(en);
        while (wrap.lastChild) {
          footerInner.insertBefore(wrap.lastChild, footerInner.firstChild);
        }
        bindExternalLinksAccordion();
      }
    }

    function syncPortalExternalLinks() {
      var nav = document.querySelector('.anan-ext-links');
      if (!nav) return;
      var en = isEn();
      var aria = nav.getAttribute(en ? 'data-ext-aria-en' : 'data-ext-aria-zh');
      if (aria) nav.setAttribute('aria-label', aria);
      nav.querySelectorAll('[data-ext-zh]').forEach(function (el) {
        var val = el.getAttribute(en ? 'data-ext-en' : 'data-ext-zh');
        if (val) el.textContent = val;
      });
    }

    function mountUnifiedFooter() {
      var isPreviewNow = /[?&]preview=1\b/.test(window.location.search || '');
      if (isPreviewNow) return;
      var legacyFt = document.getElementById('anan-report-footer');
      if (legacyFt && legacyFt.parentNode) legacyFt.parentNode.removeChild(legacyFt);
      if (document.querySelector('.footer-wordmark-stage') || document.getElementById('anan-site-footer')) {
        mountPortalExternalLinks();
        return;
      }
      var includeExt = shouldMountExternalLinks();
      var ft = document.createElement('footer');
      ft.id = 'anan-site-footer';
      ft.innerHTML = '' +
        '<div class="sh-footer-framed">' +
          (includeExt
            ? '<div class="sh-footer-ruler" aria-hidden="true"></div>' +
              buildExternalLinksNav(isEn()) +
              '<div class="sh-footer-ruler" aria-hidden="true"></div>' +
              '<div class="sh-footer-disclaimer" id="sh-footer-disclaimer"></div>'
            : '<div class="sh-footer-disclaimer" id="sh-footer-disclaimer"></div>' +
              '<div class="sh-footer-ruler" aria-hidden="true"></div>') +
          '<div class="sh-footer-copy" id="sh-footer-copy"></div>' +
          '<div class="sh-footer-wm-stage" aria-hidden="true">' +
            '<svg class="sh-footer-wm-svg" viewBox="0 0 1000 235" preserveAspectRatio="xMidYMax meet">' +
              '<text id="sh-footer-wm-text" class="sh-footer-wm-text" x="512" y="208" text-anchor="middle" font-size="224">王安安</text>' +
            '</svg>' +
            '<div class="sh-footer-wm-fade"></div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(ft);
      if (includeExt) bindExternalLinksAccordion();
    }

    function syncUnifiedFooter() {
      syncPortalExternalLinks();
      var disc = document.getElementById('sh-footer-disclaimer');
      var copy = document.getElementById('sh-footer-copy');
      var wm = document.getElementById('sh-footer-wm-text');
      if (!disc && !wm) return;
      var en = isEn();
      if (disc) {
        disc.innerHTML = en
          ? '<strong>Disclaimer:</strong> All company analyses, executive dossiers, corporate culture studies, and valuation discussions on this site are independent personal research notes compiled from public disclosures for educational reflection only, and do not constitute investment advice.'
          : '<strong>研究免责声明：</strong>本站刊载的所有公司分析、高管档案、企业文化研究及估值讨论均为作者个人公开资料整理与独立思考笔记，仅用于学术交流与投资复盘，不构成任何形式的证券买卖建议。';
      }
      if (copy) {
        copy.textContent = en
          ? '© 2026 Anan Research. All rights reserved.'
          : '© 2026 王安安数据中心 · Anan Research. All rights reserved.';
      }
      if (wm) {
        wm.textContent = en ? 'Anan' : '王安安';
      }
    }

    window.addEventListener('scroll', function () {
      host.classList.toggle('sh-scrolled', window.scrollY > 8);
    }, { passive: true });
    window.addEventListener('resize', syncReportWidth, { passive: true });

    new MutationObserver(function (mutations) {
      var langChanged = false;
      for (var i = 0; i < mutations.length; i++) {
        var an = mutations[i].attributeName;
        if (an === 'lang' || an === 'data-lang') { langChanged = true; break; }
      }
      syncUI();
      syncReportWidth();
      if (langChanged) renderSeriesCollection();
      syncUnifiedFooter();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'data-lang', 'data-theme', 'data-sidebar-collapsed']
    });

    function syncInitialPreferences(phase) {
      if (isPreview) {
        if (document.documentElement.getAttribute('data-sidebar-collapsed') !== '1') {
          document.documentElement.setAttribute('data-sidebar-collapsed', '1');
        }
        if (document.body) {
          document.body.classList.add('sidebar-collapsed');
          document.body.classList.remove('portal-detail-drawer');
        }
        syncReportWidth();
      }
      var targetTheme = (isPreview && (qTheme === 'dark' || qTheme === 'light' || qTheme === 'paper'))
        ? qTheme
        : getSystemTheme();
      desiredTheme = targetTheme;
      var curTheme = document.documentElement.getAttribute('data-theme') || 'light';
      if (curTheme !== targetTheme || (isReport && phase === 'tick0')) {
        applyThemeState(targetTheme);
      }
      if (userInteracted) return;
      var curLang = isEn() ? 'en' : 'zh';
      var enB = document.getElementById('langEnBtn');
      var zhB = document.getElementById('langZhBtn');
      if (desiredLang === 'en' || desiredLang === 'zh') {
        var btnMismatch = isReport && (
          (desiredLang === 'en' && enB && !enB.classList.contains('active')) ||
          (desiredLang === 'zh' && zhB && !zhB.classList.contains('active'))
        );
        if (curLang !== desiredLang || btnMismatch || (isReport && desiredLang === 'en')) {
          applyLangState(desiredLang, false);
        }
      }
    }

    function handleSystemThemeChange() {
      if (isPreview && (qTheme === 'dark' || qTheme === 'light' || qTheme === 'paper')) return;
      desiredTheme = getSystemTheme();
      applyThemeState(desiredTheme);
    }
    if (darkMql) {
      if (typeof darkMql.addEventListener === 'function') {
        darkMql.addEventListener('change', handleSystemThemeChange);
      } else if (typeof darkMql.addListener === 'function') {
        darkMql.addListener(handleSystemThemeChange);
      }
    }

    window.addEventListener('storage', function (ev) {
      if (!ev || isPreview) return;
      if (ev.key === 'anan_lang' && (ev.newValue === 'en' || ev.newValue === 'zh')) {
        applyLangState(ev.newValue, false);
      }
    });

    window.addEventListener('message', function (ev) {
      var d = ev && ev.data;
      if (!d || d.type !== 'anan-sync') return;
      if (d.theme === 'dark' || d.theme === 'light' || d.theme === 'paper') applyThemeState(d.theme);
      if (d.lang === 'en' || d.lang === 'zh') applyLangState(d.lang, false);
    });

    mountUnifiedFooter();
    renderSeriesCollection();
    syncReportWidth();
    syncUI();
    syncUnifiedFooter();
    setTimeout(function () { syncInitialPreferences('tick0'); }, 0);
    setTimeout(function () { syncInitialPreferences('tick120'); }, 120);
    window.addEventListener('load', function () {
      syncInitialPreferences('load');
      setTimeout(function () { syncInitialPreferences('postload'); }, 80);
    }, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountOverlays);
  } else {
    mountOverlays();
  }
})();

/* ============================================================================
   Universal Zero-Conflict Chart Hover Fallback Engine (Real Drawn-Data Labels)
   Activates ONLY when a <canvas> chart's own mousemove handler shows no tooltip
   ============================================================================ */
(function () {
  'use strict';
  if (window.__ananChartHoverInstalled) return;
  window.__ananChartHoverInstalled = true;

  var canvasLabels = new WeakMap();
  var proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (!proto) return;

  var origClear = proto.clearRect;
  var origFillText = proto.fillText;

  proto.clearRect = function (x, y, w, h) {
    try {
      var cv = this.canvas;
      if (cv && w >= Math.min(cv.width, cv.clientWidth || cv.width) * 0.45 && h >= Math.min(cv.height, cv.clientHeight || cv.height) * 0.45) {
        canvasLabels.set(cv, []);
      }
    } catch (e) {}
    return origClear.apply(this, arguments);
  };

  proto.fillText = function (text, x, y) {
    try {
      var cv = this.canvas;
      var s = String(text == null ? '' : text).trim();
      if (cv && s && s.length <= 64) {
        var cw = cv.clientWidth || cv.width || 1;
        var ch = cv.clientHeight || cv.height || 1;
        var scaleX = cv.width / cw;
        var scaleY = cv.height / ch;
        var m = typeof this.getTransform === 'function' ? this.getTransform() : null;
        var dx = m ? (m.a * x + m.c * y + m.e) / (scaleX || 1) : x;
        var dy = m ? (m.b * x + m.d * y + m.f) / (scaleY || 1) : y;
        var list = canvasLabels.get(cv);
        if (!list) { list = []; canvasLabels.set(cv, list); }
        if (list.length < 300) {
          list.push({ t: s, x: dx, y: dy });
        }
      }
    } catch (e) {}
    return origFillText.apply(this, arguments);
  };

  var autoTip = null;
  function getAutoTip() {
    if (autoTip && document.body && document.body.contains(autoTip)) return autoTip;
    if (!document.body) return null;
    autoTip = document.getElementById('ananAutoChartTip');
    if (!autoTip) {
      autoTip = document.createElement('div');
      autoTip.id = 'ananAutoChartTip';
      autoTip.className = 'chart-tip';
      autoTip.style.cssText = 'position:fixed;display:none;pointer-events:none;z-index:1500;padding:9px 12px;font-size:0.76rem;line-height:1.52;max-width:280px;';
      document.body.appendChild(autoTip);
    }
    return autoTip;
  }

  function hideAutoTip() {
    if (autoTip) autoTip.style.display = 'none';
  }

  function hasNativeTipVisible() {
    var nodes = document.querySelectorAll('#chartTooltip, .chart-tooltip, .chart-tip, [id*="tooltip" i], [id$="Tip"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.id === 'ananAutoChartTip') continue;
      var cs = getComputedStyle(el);
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05 && el.textContent.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  document.addEventListener('mousemove', function (e) {
    var cv = e.target && e.target.tagName === 'CANVAS' ? e.target : null;
    if (!cv || !cv.closest('main, .chart-card, .bm-canvas-box, .bm-panel, section')) {
      hideAutoTip();
      return;
    }
    if (window.Chart && typeof window.Chart.getChart === 'function' && window.Chart.getChart(cv)) {
      hideAutoTip();
      return;
    }
    if (hasNativeTipVisible()) {
      hideAutoTip();
      return;
    }
    var labels = canvasLabels.get(cv);
    var rect = cv.getBoundingClientRect();
    var mx = e.clientX - rect.left;
    var my = e.clientY - rect.top;
    if (!labels || !labels.length) {
      // Sparkline/mini-simulator canvas without fillText labels: surface live sibling KPI readouts
      var simCard = cv.closest('.sim-output-panel, .simulator-grid, .chart-card, .bm-panel, section');
      var pairs = [];
      if (simCard) {
        var boxes = simCard.querySelectorAll('.sim-stat-box, .sim-kpi, .kpi-card, .kpi-box, .metric-card');
        for (var b = 0; b < boxes.length && pairs.length < 3; b++) {
          var lEl = boxes[b].querySelector('.sim-stat-label, .kpi-label, span, label');
          var vEl = boxes[b].querySelector('.sim-stat-num, .kpi-value, strong, .mono');
          if (lEl && vEl && lEl !== vEl && vEl.textContent.trim()) {
            pairs.push({ k: lEl.textContent.trim().slice(0, 22), v: vEl.textContent.trim().slice(0, 28) });
          }
        }
      }
      if (!pairs.length) { hideAutoTip(); return; }
      var pct = Math.max(0, Math.min(100, Math.round((mx / Math.max(1, rect.width)) * 100)));
      var tipS = getAutoTip();
      if (!tipS) return;
      tipS.innerHTML = '<div style="font-weight:800;margin-bottom:3px;">推演轨迹进度 · ' + pct + '%</div>' +
        pairs.map(function (p) { return '<div>' + esc(p.k) + '：<b class="mono">' + esc(p.v) + '</b></div>'; }).join('');
      tipS.style.display = 'block';
      tipS.style.opacity = '1';
      var twS = tipS.offsetWidth || 210, thS = tipS.offsetHeight || 60;
      tipS.style.left = (e.clientX + 16 + twS > window.innerWidth - 10 ? Math.max(10, e.clientX - twS - 16) : e.clientX + 16) + 'px';
      tipS.style.top = Math.max(10, Math.min(window.innerHeight - thS - 10, e.clientY - 16)) + 'px';
      return;
    }

    // Filter out pure left-margin Y-axis numeric ticks when enough non-margin labels exist
    var nonMargin = labels.filter(function (lb) { return lb.x > 52; });
    var pool = nonMargin.length >= 3 ? nonMargin : labels;

    // Find closest label by distance (prioritizing X proximity for vertical charts)
    var best = null, bestScore = 1e9;
    for (var i = 0; i < pool.length; i++) {
      var lb = pool[i];
      var d = Math.hypot((lb.x - mx) * 1.15, (lb.y - my) * 0.65);
      if (d < bestScore) { bestScore = d; best = lb; }
    }
    if (!best || bestScore > Math.max(rect.width, rect.height) * 0.45) {
      hideAutoTip();
      return;
    }

    // Collect vertical column cluster vs horizontal row cluster around best
    var colItems = pool.filter(function (lb) { return Math.abs(lb.x - best.x) <= 38; });
    var rowItems = labels.filter(function (lb) { return Math.abs(lb.y - best.y) <= 16; });
    var chosen = (rowItems.length >= 2 && colItems.length <= 1) ? rowItems : colItems;
    if (!chosen.length) chosen = [best];

    // Deduplicate and order cleanly (axis/category label first, then values)
    var seen = {};
    var unique = [];
    chosen.sort(function (a, b) { return b.y - a.y; }); // bottom X-axis label first if column
    if (chosen === rowItems) chosen.sort(function (a, b) { return a.x - b.x; });
    for (var k = 0; k < chosen.length; k++) {
      var txt = chosen[k].t;
      if (!seen[txt]) { seen[txt] = 1; unique.push(txt); }
    }

    // Add chart card title for context if only 1-2 items
    var card = cv.closest('.chart-card, .bm-panel, .bm-chart-card, section');
    var headingEl = card ? card.querySelector('.chart-title, .bm-chart-title, h3, h4') : null;
    var heading = headingEl ? headingEl.textContent.trim().slice(0, 42) : '';

    var html = '';
    if (unique.length >= 2) {
      html = '<div style="font-weight:800;margin-bottom:3px;">' + esc(unique[0]) + '</div>' +
        unique.slice(1, 5).map(function (v) { return '<div class="mono" style="font-weight:700;">• ' + esc(v) + '</div>'; }).join('');
    } else {
      html = (heading ? '<div style="font-size:0.7rem;opacity:0.75;margin-bottom:2px;">' + esc(heading) + '</div>' : '') +
        '<div style="font-weight:800;">' + esc(unique[0]) + '</div>';
    }

    var tip = getAutoTip();
    if (!tip) return;
    tip.innerHTML = html;
    tip.style.display = 'block';
    tip.style.opacity = '1';
    var tw = tip.offsetWidth || 200;
    var th = tip.offsetHeight || 54;
    var lx = e.clientX + 16;
    if (lx + tw > window.innerWidth - 10) lx = Math.max(10, e.clientX - tw - 16);
    var ly = Math.max(10, Math.min(window.innerHeight - th - 10, e.clientY - 16));
    tip.style.left = lx + 'px';
    tip.style.top = ly + 'px';
  }, { passive: true });

  window.addEventListener('scroll', function () {
    hideAutoTip();
    var nativeTip = document.getElementById('chartTooltip');
    if (nativeTip) nativeTip.style.display = 'none';
  }, { passive: true });
})();

