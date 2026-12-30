// Loon compatibility shim for cmcc_sign.js (QX API -> Loon API)
// Original script logic is NOT changed: it is fetched from the upstream
// remote URL at runtime and evaluated after defining QX-style globals.
var $prefs = {
  valueForKey: function (k) { return $persistentStore.read(k); },
  setValueForKey: function (v, k) { return $persistentStore.write(v, k); }
};
var $notify = function (t, s, b) { $notification.post(t, s || "", b || ""); };
var $task = {
  fetch: function (opts) {
    return new Promise(function (resolve, reject) {
      var method = String(opts.method || "GET").toLowerCase();
      var fn = $httpClient[method] || $httpClient.get;
      fn.call($httpClient, { url: opts.url, headers: opts.headers || {}, body: opts.body }, function (err, resp, data) {
        if (err) { reject(err); return; }
        resolve({ statusCode: resp.status || resp.statusCode, headers: resp.headers || {}, body: data || "" });
      });
    });
  }
};
$httpClient.get("https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/cmcc_sign.js?v=1.0.1", function (err, resp, data) {
  if (err || !data) { console.log("[中国移动签到] 拉取源脚本失败: " + err); $done({}); return; }
  try { eval(data); } catch (e) { console.log("[中国移动签到] 源脚本执行失败: " + e); $done({}); }
});
