!function(e, t) {
    if ("object" == typeof exports && "object" == typeof module)
        module.exports = t();
    else if ("function" == typeof define && define.amd)
        define([], t);
    else {
        var s = t();
        for (var n in s)
            ("object" == typeof exports ? exports : e)[n] = s[n]
    }
}(self, ( () => ( () => {
    "use strict";
    var e = {
        26: (e, t) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }),
            t.default = class {
                static getInstance() {
                    return this.instance || (this.instance = new this),
                    this.instance
                }
            }
        }
        ,
        424: (e, t) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }),
            t.default = class {
                static get(e, t) {
                    // H2Fix
                    return t && t(null);
                    return new Promise(( (s, n) => {
                        const r = {
                            url: "",
                            responseType: "json",
                            headers: {},
                            async: !0
                        };
                        "string" == typeof e ? r.url = e : (r.url = e.url,
                        Object.assign(r, e));
                        const o = new XMLHttpRequest;
                        o.responseType = r.responseType;
                        for (const [e,t] of Object.entries(r.headers))
                            o.setRequestHeader(e, t);
                        o.open("GET", r.url, !0),
                        o.onload = function() {
                            let e = o.response;
                            if (200 != o.status && 0 != o.status || e.byteLength < 10)
                                return t && t(null),
                                void s(null);
                            try {
                                e = JSON.parse(e)
                            } catch (e) {}
                            s(e),
                            t && t(e)
                        }
                        ,
                        o.onerror = function(e) {
                            s(null),
                            t && t(null)
                        }
                        ,
                        o.send()
                    }
                    ))
                }
                static post(e, t, s) {
                    return new Promise(( (n, r) => {
                        let o = t;
                        const a = Object.assign({
                            url: "",
                            responseType: "json",
                            headers: {},
                            async: !0
                        }, e)
                          , i = new XMLHttpRequest;
                        i.open("POST", a.url, a.async);
                        for (const [e,s] of Object.entries(a.headers)) {
                            const n = e.toLowerCase();
                            i.setRequestHeader(n, s),
                            "content-type" == n && s.includes("application/x-www-form-urlencoded") && (o = Object.keys(t).map((e => `${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`)).join("&"))
                        }
                        i.responseType = a.responseType,
                        i.onload = function(e) {
                            var t = void 0 !== i.status ? i.status : 200;
                            if (200 !== t && 204 !== t && 0 !== t)
                                throw new Error("SEVRVER_OPTIONS_TIMEOUT");
                            try {
                                const e = JSON.parse(i.responseText);
                                n(e),
                                s && s(e)
                            } catch (e) {
                                throw "SEVRVER_OPTIONS" + e
                            }
                        }
                        ,
                        i.send(o)
                    }
                    ))
                }
            }
        }
        ,
        403: (e, t) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }),
            t.Poolableify = t.Poolableified = void 0;
            class s {
                constructor(e) {
                    this.freeObjects = [],
                    this.className = e
                }
                free(e) {
                    if (null == e)
                        throw "object cannot be null.";
                    this.freeObjects.push(e),
                    e.free && e.free()
                }
                obtain() {}
                get(...e) {
                    this.getor || (this.getor = () => {
                        if (this.freeObjects.length > 0)
                            return this.freeObjects.pop()
                    }
                    );
                    let t = this.getor(...e);
                    return t || (t = this.className.new ? this.className.new() : new this.className(...e)),
                    t.obtain && t.obtain(),
                    t
                }
            }
            t.default = s,
            t.Poolableified = class {
                static create() {
                    return this.POOL || (this.POOL = new s(this)),
                    this.POOL.get()
                }
                static free(e) {
                    return this.POOL.free(e)
                }
            }
            ,
            t.Poolableify = function(e, t) {
                return class extends e {
                    static create(...e) {
                        return this.POOL || (this.POOL = new s(this),
                        this.POOL.getor = t?.bind(this.POOL)),
                        this.POOL.get(...e)
                    }
                    static free(e) {
                        return this.POOL.free(e)
                    }
                }
            }
        }
        ,
        56: (e, t, s) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const n = s(403);
            class r extends n.Poolableified {
                constructor() {
                    super(...arguments),
                    this.isRunning = !1
                }
                init(e) {
                    return this.call = e,
                    this.isRunning = !1,
                    this
                }
                free() {
                    this.call = null,
                    this.isRunning = !1
                }
            }
            class o extends n.Poolableified {
                constructor() {
                    super(...arguments),
                    this._array = [],
                    this.pre = 0,
                    this.length = 0,
                    this.autoFree = !0
                }
                onProgress(e) {
                    return this.progress = e,
                    this
                }
                onClear(e) {
                    this._func_clear = e
                }
                onComplete(e) {
                    this.complete = e
                }
                push(e) {
                    if ("function" != typeof e)
                        throw "not function";
                    this._array.push(r.create().init(e)),
                    this.length = this._array.length
                }
                free() {
                    this.clear()
                }
                parallel() {
                    if (0 == this._array.length && 0 == this.pre && this.complete)
                        return this.complete(),
                        this.complete = null,
                        void (this.autoFree && o.free(this));
                    for (let e = 0; e < this._array.length; e++) {
                        const t = this._array[e];
                        t.isRunning || (t.isRunning = !0,
                        t.call(( () => {
                            this.pre++,
                            this.progress && this.progress(this.pre, this.length),
                            this.parallel()
                        }
                        )))
                    }
                    0 !== this.length && this.length == this.pre && (this.complete && this.complete(),
                    this.complete = null,
                    this.autoFree && o.free(this))
                }
                clear() {
                    this._func_clear && this._func_clear(),
                    this._func_clear = null,
                    this._array.length = 0,
                    this.pre = this.length = 0,
                    this.progress = null,
                    this.complete = null
                }
                sequence() {
                    const e = this._array.shift();
                    e ? e.call(( () => {
                        this.pre++,
                        this.progress && this.progress(this.pre, this.length),
                        this.sequence()
                    }
                    )) : (this.complete && this.complete(),
                    this.complete = null,
                    this.autoFree && o.free(this))
                }
            }
            t.default = o
        }
        ,
        521: (e, t, s) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const n = s(26)
              , r = s(424)
              , o = s(56);
            class a extends n.default {
                constructor() {
                    super(...arguments),
                    this.inited = !1
                }
                init(e) {
                    if (this.inited)
                        return;
                    this.inited = !0;
                    const t = o.default.create();
                    t.push((t => {
                        r.default.get({
                            url: e.json
                        }, (s => {
                            this.forgames = [];
                            for (const t of s || [])
                                t.appName = t.nameid || "",
                                t.id = t.id + "",
                                t.appName.toLowerCase() !== e.appName.toLowerCase() && this.forgames.push(t);
                            t()
                        }
                        ))
                    }
                    )),
                    t.push((e => {
                        YYGGames.assetManager.__init__(),
                        cc.assetManager.downloader._remoteServerAddress = "https://h5gamessdk.yyggames.com/sdk/YYGGames_modules/module_frogames/CocosEngineGame/",
                        cc.assetManager.downloader.remoteServerAddress ? (cc.assetManager.downloader.remoteBundles = cc.assetManager.downloader.remoteBundles || [],
                        cc.assetManager.downloader.bundleVers = cc.assetManager.downloader.bundleVers || {},
                        cc.assetManager.downloader.remoteBundles.push("forgames"),
                        cc.assetManager.loadBundle("forgames", ( (t, s) => {
                            t || (this.forgamesBundle = s),
                            e()
                        }
                        ))) : e()
                    }
                    )),
                    t.onComplete(( () => {
                        const t = o.default.create();
                        t.push((t => {
                            this.forgamesBundle ? this.forgamesBundle?.load("GameBanner", cc.Prefab, ( (s, n) => {
                                let r = n.data.getComponent("GameBanner") || n.data._components?.find((e => "GameBanner<GameBanner>" == e.name));
                                r && (r.width = e.width,
                                r.height = e.height,
                                this.gameBanner = n),
                                t()
                            }
                            )) : t()
                        }
                        )),
                        t.push((t => {
                            this.forgamesBundle ? this.forgamesBundle?.load("GameBox", cc.Prefab, ( (s, n) => {
                                let r = n.data.getComponent("GameBox") || n.data._components?.find((e => "GameBox<GameBox>" == e.name));
                                r && (r.width = e.width,
                                r.height = e.height,
                                this.gameBox = n),
                                t()
                            }
                            )) : t()
                        }
                        )),
                        t.onComplete(( () => {
                            e.cb(this)
                        }
                        )),
                        t.parallel()
                    }
                    )),
                    t.parallel()
                }
            }
            t.default = a,
            e.exports = a.getInstance(),
            window.module_forgames_CocosEngineGame = a.getInstance()
        }
    }
      , t = {};
    return function s(n) {
        var r = t[n];
        if (void 0 !== r)
            return r.exports;
        var o = t[n] = {
            exports: {}
        };
        return e[n](o, o.exports, s),
        o.exports
    }(521)
}
)()));
