if(typeof scope == undefined){
    scope = {};
}
scope.chromeApp = $('#searchEngines').is(':visible');
/*省市*/
/*cookie操作*/
var cookieDo = {
    year : 30*24*60*60*1000,
    setCookie : function(c_name,value, domain, path, expiredays) {
        var exdate=new Date();exdate = new Date(exdate.getTime()+expiredays);
        document.cookie=c_name+ "=" + value +
                ((domain==null) ? "" : ";domain="+domain) +
                ((path==null) ? "" : ";path="+path) +
                ((expiredays==null) ? "" : ";expires="+exdate.toGMTString());
    },
    getCookie : function(c_name) {
        if (document.cookie.length>0) {
            c_start=document.cookie.indexOf(c_name + "=");
            if (c_start!=-1) {
                c_start=c_start + c_name.length+1;
                c_end=document.cookie.indexOf(";",c_start);
                if (c_end==-1) c_end=document.cookie.length;
                return unescape(document.cookie.substring(c_start,c_end));
            }
        }
        return "";
    }
};
/*导航tab切换 配置文件*/
$(function () {
    // 搜索引擎顺序（即搜索框下方图标按钮的显示顺序）
    window.SE_ORDER = ['bing', 'so360', 'toutiao', 'baidu', 'sogou', 'google', 'yandex'];

    // 生成某个垂搜 tab 下的搜索引擎列表，def 为默认选中的引擎
    function makeSE(def) {
        var arr = [];
        for (var i = 0; i < window.SE_ORDER.length; i++) {
            arr.push({'name': window.SE_ORDER[i], 'state': (window.SE_ORDER[i] === def ? 1 : 0)});
        }
        return arr;
    }

    // 搜索的tabs（已去掉“更多»”）
    window.DATAS = [
        {'chName': '网页', 'name': 'web', 'se': makeSE('bing')},
        {'chName': '图片', 'name': 'image', 'se': makeSE('bing')},
        {'chName': '视频', 'name': 'video', 'se': makeSE('bing')},
        {'chName': '音乐', 'name': 'music', 'se': makeSE('bing')},
        {'chName': '购物', 'name': 'gouwu', 'se': makeSE('bing')},
        {'chName': '热闻', 'name': 'news', 'se': makeSE('toutiao')},
        {'chName': '词典', 'name': 'dict', 'se': makeSE('bing')},
        {'chName': '翻译', 'name': 'fanyi', 'se': makeSE('bing')}
    ];

    // 搜索引擎的JSON数据
    // name：tab上的名称；brand：左侧大logo文字；color：品牌色；
    // fullname：搜索按钮文字；logo：图标；
    // vs：各垂搜对应的 logoLink（站点）、param（参数名）、searchLink（搜索接口）
    window.SE = {
        'bing': {
            'name': '必应',
            'brand': '必应',
            'color': '#0078D4',
            'fullname': '必应搜索',
            'logo': 'images/se/bing.png',
            'vs': {
                'web': {
                    'logoLink': 'https://cn.bing.com/',
                    'param': 'q',
                    'searchLink': 'https://cn.bing.com/search'
                },
                'image': {
                    'logoLink': 'https://cn.bing.com/images',
                    'param': 'q',
                    'searchLink': 'https://cn.bing.com/images/search'
                },
                'video': {
                    'logoLink': 'https://cn.bing.com/videos',
                    'param': 'q',
                    'searchLink': 'https://cn.bing.com/videos/search'
                },
                'news': {
                    'logoLink': 'https://cn.bing.com/news',
                    'param': 'q',
                    'searchLink': 'https://cn.bing.com/news/search'
                },
                'dict': {
                    'logoLink': 'https://cn.bing.com/dict',
                    'param': 'q',
                    'searchLink': 'https://cn.bing.com/dict/search'
                }
            }
        },
        'so360': {
            'name': '360',
            'brand': '360搜索',
            'color': '#19B955',
            'fullname': '360搜索',
            'logo': 'images/se/so360.png',
            'vs': {
                'web': {
                    'logoLink': 'https://www.so.com/',
                    'param': 'q',
                    'searchLink': 'https://www.so.com/s'
                },
                'image': {
                    'logoLink': 'https://image.so.com/',
                    'param': 'q',
                    'searchLink': 'https://image.so.com/i'
                },
                'video': {
                    'logoLink': 'https://tv.so.com/',
                    'param': 'q',
                    'searchLink': 'https://tv.so.com/search'
                },
                'news': {
                    'logoLink': 'https://news.so.com/',
                    'param': 'q',
                    'searchLink': 'https://news.so.com/ns'
                }
            }
        },
        'toutiao': {
            'name': '头条',
            'brand': '头条搜索',
            'color': '#F04142',
            'fullname': '头条搜索',
            'logo': 'images/se/toutiao.png',
            'vs': {
                'web': {
                    'logoLink': 'https://so.toutiao.com/',
                    'param': 'keyword',
                    'searchLink': 'https://so.toutiao.com/search'
                },
                'news': {
                    'logoLink': 'https://so.toutiao.com/',
                    'param': 'keyword',
                    'searchLink': 'https://so.toutiao.com/search'
                }
            }
        },
        'baidu': {
            'name': '百度',
            'brand': '百度',
            'color': '#2932E1',
            'fullname': '百度搜索',
            'logo': 'images/se/baidu.png',
            'vs': {
                'web': {
                    'logoLink': 'https://www.baidu.com/',
                    'param': 'wd',
                    'searchLink': 'https://www.baidu.com/s'
                },
                'image': {
                    'logoLink': 'https://image.baidu.com/',
                    'param': 'word',
                    'searchLink': 'https://image.baidu.com/search/index?tn=baiduimage'
                },
                'video': {
                    'logoLink': 'https://v.baidu.com/',
                    'param': 'word',
                    'searchLink': 'https://v.baidu.com/v'
                },
                'news': {
                    'logoLink': 'https://news.baidu.com/',
                    'param': 'word',
                    'searchLink': 'https://news.baidu.com/ns'
                },
                'music': {
                    'logoLink': 'https://music.baidu.com/',
                    'param': 'key',
                    'searchLink': 'https://music.baidu.com/search'
                },
                'dict': {
                    'logoLink': 'https://dict.baidu.com/',
                    'param': 'wd',
                    'searchLink': 'https://dict.baidu.com/s'
                },
                'fanyi': {
                    'logoLink': 'https://fanyi.baidu.com/',
                    'param': 'query',
                    'searchLink': 'https://fanyi.baidu.com/translate'
                }
            }
        },
        'sogou': {
            'name': '搜狗',
            'brand': '搜狗',
            'color': '#FF6A00',
            'fullname': '搜狗搜索',
            'logo': 'images/se/sogou.png',
            'vs': {
                'web': {
                    'logoLink': 'https://www.sogou.com/',
                    'param': 'query',
                    'searchLink': 'https://www.sogou.com/web'
                },
                'image': {
                    'logoLink': 'https://pic.sogou.com/',
                    'param': 'query',
                    'searchLink': 'https://pic.sogou.com/pics'
                },
                'video': {
                    'logoLink': 'https://v.sogou.com/',
                    'param': 'query',
                    'searchLink': 'https://v.sogou.com/v'
                },
                'news': {
                    'logoLink': 'https://news.sogou.com/',
                    'param': 'query',
                    'searchLink': 'https://news.sogou.com/news'
                },
                'fanyi': {
                    'logoLink': 'https://fanyi.sogou.com/',
                    'param': 'keyword',
                    'searchLink': 'https://fanyi.sogou.com/text'
                }
            }
        },
        'google': {
            'name': '谷歌',
            'brand': 'Google',
            'color': '#4285F4',
            'fullname': 'Google',
            'logo': 'images/se/google.png',
            'vs': {
                'web': {
                    'logoLink': 'https://www.google.com/',
                    'param': 'q',
                    'searchLink': 'https://www.google.com/search'
                },
                'image': {
                    'logoLink': 'https://www.google.com/imghp',
                    'param': 'q',
                    'searchLink': 'https://www.google.com/search?tbm=isch'
                },
                'video': {
                    'logoLink': 'https://www.google.com/videohp',
                    'param': 'q',
                    'searchLink': 'https://www.google.com/search?tbm=vid'
                },
                'news': {
                    'logoLink': 'https://news.google.com/',
                    'param': 'q',
                    'searchLink': 'https://news.google.com/search'
                },
                'fanyi': {
                    'logoLink': 'https://translate.google.com/',
                    'param': 'text',
                    'searchLink': 'https://translate.google.com/'
                }
            }
        },
        'yandex': {
            'name': 'Yandex',
            'brand': 'Yandex',
            'color': '#FC3F1D',
            'fullname': 'Yandex',
            'logo': 'images/se/yandex.png',
            'vs': {
                'web': {
                    'logoLink': 'https://yandex.com/',
                    'param': 'text',
                    'searchLink': 'https://yandex.com/search/'
                },
                'image': {
                    'logoLink': 'https://yandex.com/images/',
                    'param': 'text',
                    'searchLink': 'https://yandex.com/images/search'
                },
                'video': {
                    'logoLink': 'https://yandex.com/video/',
                    'param': 'text',
                    'searchLink': 'https://yandex.com/video/search'
                },
                'news': {
                    'logoLink': 'https://yandex.com/news/',
                    'param': 'text',
                    'searchLink': 'https://yandex.com/news/search'
                }
            }
        }
    };
});

// 邮箱登陆$(function($){
    var DATAS = window.DATAS || [];
    var SE = window.SE || {};

    var $wrap = $('#searchWrap');
    var $logo = $('#logos a');
    var $tabs = $wrap.find('ul.cnav-list');
    var $form = $wrap.find('form.c-fm-w');
    var $input = $('#query');
    var $submitBtn = $wrap.find('input.s-btn');
    var $ses = $('#searchEngines');

    if (!$wrap.length || !$form.length
            || !$input.length || !$submitBtn.length || !DATAS.length) {
        return false;
    }

    var tabCur = 0;

    // ---------------------------------------------------------------
    // 生成单个 tab。如：['网页', '图片', '视频' ...]
    function createSingleTab(obj, idx, isDefault) {
        return '<li class="' + (isDefault ? 'current' : '') + '" ' +
                'data-index="' + idx + '" data-vs="' + obj['name'] + '">' +
                '<a href="javascript:void(0);">' + obj['chName'] + '</a>' +
                '</li>';
    }

    // ---------------------------------------------------------------
    // 生成单个搜索引擎按钮（图标 + 名称）
    function createSingleRadio(seKey, seName, vs, isDefault) {
        return '<label' + (isDefault ? ' class="cur"' : '') + ' title="' + seName + '">' +
                '<input hidefocus="true" type="radio" name="opt-se" ' +
                'data-vs="' + vs + '" data-site="' + seKey + '"' +
                (isDefault ? ' checked="checked"' : '') + ' />' +
                '<img src="' + SE[seKey]['logo'] + '" alt="' + seName + '" />' +
                '<span>' + seName + '</span>' +
                '</label>';
    }

    // ---------------------------------------------------------------
    // 取某个 tab 下被标记为默认的搜索引擎
    function getDefaultSE(seArr) {
        for (var i = 0; i < seArr.length; i++) {
            if (seArr[i]['state'] === 1 && SE[seArr[i]['name']]) {
                return SE[seArr[i]['name']];
            }
        }
        return SE[seArr[0]['name']];
    }

    // ---------------------------------------------------------------
    // 根据所选搜索引擎，更新对应的['logo', 'form', 'input', 'submit']
    // 该引擎没有对应垂搜时，回落到网页搜索
    function updateSEExtends(se, vs) {
        var conf = (se['vs'] && se['vs'][vs]) ? se['vs'][vs] : se['vs']['web'];

        // 更新左侧大 logo（图标 + 品牌名 + 品牌色）
        if ($logo.length) {
            $logo.attr('href', conf['logoLink']).attr('target', '_blank');
            $logo.find('img').attr('src', se['logo']).attr('alt', se['brand'] || se['name']);
            $logo.find('em').text(se['brand'] || se['name']).css('color', '#000000');
        }

        // 更新 form 表单
        $form.attr('action', conf['searchLink']);

        // 更新 input name
        if (typeof sug !== 'undefined' && sug) {
            sug.term = $input.attr('value');  //防止触发suggest的onpropertychange事件
        }
        $input.attr('name', conf['param']);

        // 更新 提交按钮 名称
        $submitBtn.val('搜索一下');
    }

    // ---------------------------------------------------------------
    // 记住所选引擎：写入所有 tab，切换 tab 后保持不变
    function updateDefaultSE(site) {
        for (var i = 0; i < DATAS.length; i++) {
            var seArr = DATAS[i]['se'];
            for (var j = 0; j < seArr.length; j++) {
                seArr[j]['state'] = (seArr[j]['name'] === site) ? 1 : 0;
            }
        }
    }

    // ---------------------------------------------------------------
    // 渲染某个 tab 下的搜索引擎按钮
    function initSearchEngines(tab) {
        var seArr = tab['se'];
        var vs = tab['name'];
        var _sesHA = [];
        for (var i = 0; i < seArr.length; i++) {
            var key = seArr[i]['name'];
            if (!SE[key]) {
                continue;
            }
            _sesHA.push(createSingleRadio(
                    key,
                    SE[key]['name'],
                    vs,
                    (seArr[i]['state'] === 1 ? true : false)
                    ));
        }
        $ses.html(_sesHA.join(''));
        updateSEExtends(getDefaultSE(seArr), vs);
    }

    // ---------------------------------------------------------------
    // 初始化：读取上次选择的引擎 -> 渲染 tabs -> 渲染引擎按钮
    var siteSaved = cookieDo.getCookie("data-site");
    if (siteSaved && SE[siteSaved]) {
        updateDefaultSE(siteSaved);
    }

    // 垂搜 tabs 可选：页面上没有 ul.cnav-list 时只保留图标式引擎切换
    if ($tabs.length) {
        var _tabHA = [];
        for (var i = 0; i < DATAS.length; i++) {
            _tabHA.push(createSingleTab(DATAS[i], i, (i === tabCur ? true : false)));
        }
        $tabs.html(_tabHA.join(''));
    }
    initSearchEngines(DATAS[tabCur]);

    // ---------------------------------------------------------------
    // 选择搜索引擎 - 点击图标
    $ses.delegate('label', 'click', function (evt) {
        var target = $(evt.target);
        // 由单选框冒泡上来的点击不再处理，避免重复执行
        if (target.is('input')) {
            return;
        }
        var label = $(this);
        var input = label.find('input');
        var site = input.attr('data-site');
        var vs = input.attr('data-vs');
        if (!SE[site]) {
            return;
        }
        $ses.find('label').removeClass('cur');
        label.addClass('cur');
        cookieDo.setCookie("data-site", site, location.hostname, "/", cookieDo.year);
        updateSEExtends(SE[site], vs);
        updateDefaultSE(site);
        $input.focus();
        return false;
    });

    // ---------------------------------------------------------------
    // 切换垂搜 tab（页面无 tabs 时不绑定）
    if ($tabs.length) {
        $tabs.delegate('li', 'click', function () {
            var target = $(this);
            var index = parseInt(target.attr('data-index'), 10);

            // 点击当前 tab，直接返回
            if (isNaN(index) || target.hasClass('current')) {
                return false;
            }

            $tabs.find('li').removeClass('current');
            target.addClass('current');
            tabCur = index;
            initSearchEngines(DATAS[index]);
            $input.focus();
            return false;
        });
    }
});

// 设为首页$(function($){
    function setHomePage(obj) {
        var url = location.href;
        try {
            obj.style.behavior = 'url(#default#homepage)';
            obj.setHomePage(url);
        } catch(e) {
            if (window.netscape) {
                try {
                    netscape.security.PrivilegeManager.enablePrivilege("UniversalXPConnect");
                }catch (e)  {
                    alert("抱歉！您的浏览器不支持直接设为首页。请在浏览器地址栏输入“about:config”并回车然后将[signed.applets.codebase_principal_support]设置为“true”，点击“加入收藏”后忽略安全提示，即可设置成功。");
                }
                var prefs = Components.classes['@mozilla.org/preferences-service;1'].getService(Components.interfaces.nsIPrefBranch);
                prefs.setCharPref('browser.startup.homepage',url);
            }else{
                alert("您的浏览器不支持此功能，请手动设置。");
            }
        }
    }
    $("#setHomePage").bind("click",function(){setHomePage(this);});
});

/*未阅读邮件数字*/