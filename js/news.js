/* ---------------------------------------------------------------
   热门新闻（左栏）实时数据加载
   数据源：百度热搜榜  https://top.baidu.com/board?tab=realtime
   接口：codelife 热搜聚合（返回 JSON，允许跨域）
   想换源只改下面的 BOARD_ID 即可：
     百度热搜   Jb0vmloB1G
     微博热搜   KqndgxeLl9
     知乎热榜   mproPpoq6O
     36氪       Q1Vd5Ko85R
   --------------------------------------------------------------- */
(function () {
    var BOARD_ID  = 'Jb0vmloB1G';
    var BOARD_URL = 'https://top.baidu.com/board?tab=realtime';
    var API       = 'https://api.codelife.cc/api/top/list?lang=cn&id=';
    var COUNT     = 5;

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function render(list) {
        var box = document.querySelector ? document.querySelector('.mod-news ul') : null;
        if (!box || !list || !list.length) { return; }
        var html = '', n = 0, i, it, title, link;
        for (i = 0; i < list.length && n < COUNT; i++) {
            it = list[i] || {};
            title = (it.title || '').replace(/^\s+|\s+$/g, '');
            link  = it.link || BOARD_URL;
            if (!title) { continue; }
            n++;
            html += '<li>'
                 +  '<span>[<a href="' + BOARD_URL + '" target="_blank" title="查看热搜榜">' + n + '</a>]</span>'
                 +  '<a href="' + esc(link) + '" target="_blank" title="' + esc(title) + '">' + esc(title) + '</a>'
                 +  '</li>';
        }
        if (html) { box.innerHTML = html; }
    }

    function load() {
        try {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', API + BOARD_ID + '&_=' + new Date().getTime(), true);
            xhr.timeout = 8000;
            xhr.onreadystatechange = function () {
                if (xhr.readyState !== 4) { return; }
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        var json = JSON.parse(xhr.responseText);
                        if (json && json.data) { render(json.data); }
                    } catch (e) {}
                }
            };
            xhr.send(null);
        } catch (e) {}
    }

    if (document.addEventListener) {
        document.addEventListener('DOMContentLoaded', load, false);
    } else if (window.attachEvent) {
        window.attachEvent('onload', load);
    }
})();
