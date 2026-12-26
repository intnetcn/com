/*!
 * 旭网留言板 · 纯前端版（无后台、无请求）
 * 留言保存在访客本机浏览器 localStorage，不上传任何服务器。
 * 首页与 /feedback/ 共用同一个存储键，两处显示同一份留言。
 */
(function () {
    'use strict';

    var KEY = 'xuw_board_v1';
    var LIMIT = 500;
    var GAP = 10 * 1000; // 同一浏览器两次提交最小间隔

    // 站长置顶留言（固定展示，不写入本机存储）
    var SEEDS = [
        { n: '站长', owner: true, d: '2026-12-27 09:00', t: '欢迎在下方留言：想推荐的网站、打不开的链接、想撤下的收录，都可以写在这里。' },
        { n: '站长', owner: true, d: '2026-12-27 09:02', t: '说明一下：本站是纯静态页面，没有后台也没有数据库，留言只保存在你自己的浏览器里，别人看不到；换设备或清缓存后会消失。' }
    ];

    function $(id) { return document.getElementById(id); }

    function read() {
        try {
            var raw = window.localStorage.getItem(KEY);
            var arr = raw ? JSON.parse(raw) : [];
            return Object.prototype.toString.call(arr) === '[object Array]' ? arr : [];
        } catch (e) { return []; }
    }

    function write(arr) {
        try {
            window.localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 200)));
            return true;
        } catch (e) { return false; }
    }

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    function now() {
        var d = new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
            ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    }

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) { e.className = cls; }
        if (text !== undefined) { e.textContent = text; }
        return e;
    }

    function buildItem(m, index, list) {
        var li = el('li', 'board-item');
        var meta = el('div', 'board-meta');
        meta.appendChild(el('span', 'board-name', m.n));
        if (m.owner) { meta.appendChild(el('span', 'board-owner', '置顶')); }
        if (m.local) { meta.appendChild(el('span', 'board-owner', '本机')); }
        meta.appendChild(el('span', 'board-time', m.d));
        if (m.local) {
            var btn = el('button', 'board-del', '删除');
            btn.type = 'button';
            btn.setAttribute('data-i', index);
            btn.onclick = function () {
                var arr = read();
                arr.splice(index, 1);
                write(arr);
                render();
            };
            meta.appendChild(btn);
        }
        li.appendChild(meta);
        li.appendChild(el('div', 'board-text', m.t));
        return li;
    }

    function render() {
        var ul = $('boardList');
        if (!ul) { return; }
        var mine = read();
        while (ul.firstChild) { ul.removeChild(ul.firstChild); }

        mine.forEach(function (m, i) { ul.appendChild(buildItem(m, i, ul)); });
        SEEDS.forEach(function (m) { ul.appendChild(buildItem(m, -1, ul)); });

        var cnt = $('boardMine');
        if (cnt) { cnt.textContent = mine.length ? ('本机共 ' + mine.length + ' 条留言') : '本机还没有留言'; }
        var clr = $('boardClear');
        if (clr) { clr.style.display = mine.length ? 'inline-block' : 'none'; }
    }

    function msg(text, ok) {
        var m = $('boardMsg');
        if (!m) { return; }
        m.textContent = text || '';
        m.className = 'board-msg' + (ok ? ' ok' : '');
    }

    function init() {
        var form = $('boardForm');
        if (!form) { return; }
        var nameEl = $('boardName'), mailEl = $('boardMail'), textEl = $('boardText');
        var countEl = $('boardCount'), clearEl = $('boardClear');
        var last = 0;

        function upd() {
            if (countEl && textEl) {
                var n = textEl.value.length;
                countEl.textContent = n + ' / ' + LIMIT;
                countEl.style.color = n > LIMIT ? '#C0392B' : '#98A5A1';
            }
        }
        if (textEl) {
            textEl.addEventListener('input', upd);
            textEl.addEventListener('propertychange', upd);
        }
        upd();

        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var name = (nameEl.value || '').replace(/^\s+|\s+$/g, '');
            var text = (textEl.value || '').replace(/^\s+|\s+$/g, '');
            var mail = (mailEl ? mailEl.value : '').replace(/^\s+|\s+$/g, '');

            if (!name) { msg('请填写昵称'); nameEl.focus(); return; }
            if (name.length > 20) { msg('昵称请控制在 20 字内'); nameEl.focus(); return; }
            if (text.length < 2) { msg('留言内容太短了'); textEl.focus(); return; }
            if (text.length > LIMIT) { msg('留言请控制在 ' + LIMIT + ' 字内'); textEl.focus(); return; }
            if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { msg('邮箱格式不对（可留空）'); mailEl.focus(); return; }

            var t = new Date().getTime();
            if (t - last < GAP) { msg('刚发过一条，请稍等几秒再发'); return; }

            var arr = read();
            arr.unshift({ n: name, t: text, d: now(), local: true, m: mail ? 1 : 0 });
            if (!write(arr)) { msg('浏览器禁止了本地存储，留言没保存（隐私模式？）'); return; }

            last = t;
            textEl.value = '';
            upd();
            render();
            msg('已保存到本机浏览器', true);
        });

        if (clearEl) {
            clearEl.addEventListener('click', function () {
                if (!window.confirm('清空本机保存的 ' + read().length + ' 条留言？此操作不可恢复。')) { return; }
                write([]);
                render();
                msg('本机留言已清空', true);
            });
        }

        render();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
