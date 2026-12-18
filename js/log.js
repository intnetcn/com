function ct(o,p,t,ty){
    var nocache = new Date().getTime(); 
    var i = new Image;
    if(t == null) t = o.innerHTML;
    i.src = "/requestlog?url="+encodeURIComponent(o.href)+"&pos="+p+"&title="+t+"&testType="+ty+"&timestamp=" + nocache;
    return true;
}

function ctlog(p,t,ty){
    var nocache = new Date().getTime(); 
    var i = new Image;
    i.src = "/requestlog?pos="+p+"&title="+t+"&testType="+ty+"&timestamp=" + nocache;
    return true;
}
/* 天气入口：数据来自 api.open-meteo.com（页面内联脚本），点击天气条打开中国天气网对应城市页 */
var WT_CITY_CODE = {
    "泰安":"101120801","济南":"101120101","青岛":"101120201","临沂":"101120901","济宁":"101120701",
    "北京":"101010100","上海":"101020100","天津":"101030100","重庆":"101040100","广州":"101280101",
    "深圳":"101280601","杭州":"101210101","南京":"101190101","武汉":"101200101","成都":"101270101",
    "西安":"101110101","郑州":"101180101","沈阳":"101070101"
};

function getWtCity(){
    var name = "", box = document.querySelector ? document.querySelector(".wt-city") : null;
    if(box){
        name = box.textContent || box.innerText || "";
    }
    if(!name && ele("city")){
        name = ele("city").innerHTML.split("<")[0];
    }
    name = (name || "").replace(/近日天气|天气预报|天气/g, "").replace(/\s+/g, "");
    return name || "泰安";
}

function openWeather(){
    var cityName = getWtCity();
    var code = WT_CITY_CODE[cityName];
    var url = code ? "https://www.weather.com.cn/weather/" + code + ".shtml" : "https://www.weather.com.cn/";
    ctlog('searchWeather',cityName,'xuw');
    window.open(url, "_blank");
}

(function(){
    var wrap = document.querySelector ? document.querySelector(".hd-weather") : null;
    if(!wrap || wrap.getAttribute("data-wtbound")) return;
    wrap.setAttribute("data-wtbound","1");
    wrap.style.cursor = "pointer";
    wrap.title = "点击查看" + getWtCity() + "天气预报（中国天气网）";
    wrap.onclick = function(){ openWeather(); };
})();
function ele(elementId){
    return document.getElementById(elementId);
} 
