(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // node_modules/tslib/tslib.es6.mjs
  var tslib_es6_exports = {};
  __export(tslib_es6_exports, {
    __addDisposableResource: () => __addDisposableResource,
    __assign: () => __assign,
    __asyncDelegator: () => __asyncDelegator,
    __asyncGenerator: () => __asyncGenerator,
    __asyncValues: () => __asyncValues,
    __await: () => __await,
    __awaiter: () => __awaiter,
    __classPrivateFieldGet: () => __classPrivateFieldGet,
    __classPrivateFieldIn: () => __classPrivateFieldIn,
    __classPrivateFieldSet: () => __classPrivateFieldSet,
    __createBinding: () => __createBinding,
    __decorate: () => __decorate,
    __disposeResources: () => __disposeResources,
    __esDecorate: () => __esDecorate,
    __exportStar: () => __exportStar,
    __extends: () => __extends,
    __generator: () => __generator,
    __importDefault: () => __importDefault,
    __importStar: () => __importStar,
    __makeTemplateObject: () => __makeTemplateObject,
    __metadata: () => __metadata,
    __param: () => __param,
    __propKey: () => __propKey,
    __read: () => __read,
    __rest: () => __rest,
    __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
    __runInitializers: () => __runInitializers,
    __setFunctionName: () => __setFunctionName,
    __spread: () => __spread,
    __spreadArray: () => __spreadArray,
    __spreadArrays: () => __spreadArrays,
    __values: () => __values,
    default: () => tslib_es6_default
  });
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }
  function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  }
  function __param(paramIndex, decorator) {
    return function(target, key) {
      decorator(target, key, paramIndex);
    };
  }
  function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) {
      if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
      return f;
    }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
      var context = {};
      for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
      for (var p in contextIn.access) context.access[p] = contextIn.access[p];
      context.addInitializer = function(f) {
        if (done) throw new TypeError("Cannot add initializers after decoration has completed");
        extraInitializers.push(accept(f || null));
      };
      var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
      if (kind === "accessor") {
        if (result === void 0) continue;
        if (result === null || typeof result !== "object") throw new TypeError("Object expected");
        if (_ = accept(result.get)) descriptor.get = _;
        if (_ = accept(result.set)) descriptor.set = _;
        if (_ = accept(result.init)) initializers.unshift(_);
      } else if (_ = accept(result)) {
        if (kind === "field") initializers.unshift(_);
        else descriptor[key] = _;
      }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
  }
  function __runInitializers(thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
      value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
  }
  function __propKey(x) {
    return typeof x === "symbol" ? x : "".concat(x);
  }
  function __setFunctionName(f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
  }
  function __metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1) throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _) try {
        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
        if (y = 0, t) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _.label++;
            return { value: op[1], done: false };
          case 5:
            _.label++;
            y = op[1];
            op = [0];
            continue;
          case 7:
            op = _.ops.pop();
            _.trys.pop();
            continue;
          default:
            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
              _ = 0;
              continue;
            }
            if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
              _.label = op[1];
              break;
            }
            if (op[0] === 6 && _.label < t[1]) {
              _.label = t[1];
              t = op;
              break;
            }
            if (t && _.label < t[2]) {
              _.label = t[2];
              _.ops.push(op);
              break;
            }
            if (t[2]) _.ops.pop();
            _.trys.pop();
            continue;
        }
        op = body.call(thisArg, _);
      } catch (e) {
        op = [6, e];
        y = 0;
      } finally {
        f = t = 0;
      }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __exportStar(m, o) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
  }
  function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
      next: function() {
        if (o && i >= o.length) o = void 0;
        return { value: o && o[i++], done: !o };
      }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r && !r.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  }
  function __spread() {
    for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
    return ar;
  }
  function __spreadArrays() {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
        r[k] = a[j];
    return r;
  }
  function __spreadArray(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
        ar[i] = from[i];
      }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
  }
  function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  }
  function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function awaitReturn(f) {
      return function(v) {
        return Promise.resolve(v).then(f, reject);
      };
    }
    function verb(n, f) {
      if (g[n]) {
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
        if (f) i[n] = f(i[n]);
      }
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
    }
  }
  function __asyncDelegator(o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function(e) {
      throw e;
    }), verb("return"), i[Symbol.iterator] = function() {
      return this;
    }, i;
    function verb(n, f) {
      i[n] = o[n] ? function(v) {
        return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v;
      } : f;
    }
  }
  function __asyncValues(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  function __makeTemplateObject(cooked, raw) {
    if (Object.defineProperty) {
      Object.defineProperty(cooked, "raw", { value: raw });
    } else {
      cooked.raw = raw;
    }
    return cooked;
  }
  function __importStar(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
    }
    __setModuleDefault(result, mod);
    return result;
  }
  function __importDefault(mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  }
  function __classPrivateFieldGet(receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
  }
  function __classPrivateFieldSet(receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
  }
  function __classPrivateFieldIn(state, receiver) {
    if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof state === "function" ? receiver === state : state.has(receiver);
  }
  function __addDisposableResource(env, value, async) {
    if (value !== null && value !== void 0) {
      if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
      var dispose, inner;
      if (async) {
        if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
        dispose = value[Symbol.asyncDispose];
      }
      if (dispose === void 0) {
        if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
        dispose = value[Symbol.dispose];
        if (async) inner = dispose;
      }
      if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
      if (inner) dispose = function() {
        try {
          inner.call(this);
        } catch (e) {
          return Promise.reject(e);
        }
      };
      env.stack.push({ value, dispose, async });
    } else if (async) {
      env.stack.push({ async: true });
    }
    return value;
  }
  function __disposeResources(env) {
    function fail(e) {
      env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
      env.hasError = true;
    }
    var r, s = 0;
    function next() {
      while (r = env.stack.pop()) {
        try {
          if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
          if (r.dispose) {
            var result = r.dispose.call(r.value);
            if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
              fail(e);
              return next();
            });
          } else s |= 1;
        } catch (e) {
          fail(e);
        }
      }
      if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
      if (env.hasError) throw env.error;
    }
    return next();
  }
  function __rewriteRelativeImportExtension(path, preserveJsx, extraExtensions, ignoreCase) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
      if (extraExtensions) {
        for (var extension in extraExtensions) {
          var suffix = path.slice(-extension.length);
          if (suffix === extension || ignoreCase && suffix.toLowerCase() === extension.toLowerCase()) {
            var output = extraExtensions[extension];
            return output === extension ? path : path.slice(0, -extension.length) + output;
          }
        }
      }
      return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
        return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
      });
    }
    return path;
  }
  var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
  var init_tslib_es6 = __esm({
    "node_modules/tslib/tslib.es6.mjs"() {
      extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      __assign = function() {
        __assign = Object.assign || function __assign2(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign.apply(this, arguments);
      };
      __createBinding = Object.create ? function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = { enumerable: true, get: function() {
            return m[k];
          } };
        }
        Object.defineProperty(o, k2, desc);
      } : function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        o[k2] = m[k];
      };
      __setModuleDefault = Object.create ? function(o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      } : function(o, v) {
        o["default"] = v;
      };
      ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
      };
      tslib_es6_default = {
        __extends,
        __assign,
        __rest,
        __decorate,
        __param,
        __esDecorate,
        __runInitializers,
        __propKey,
        __setFunctionName,
        __metadata,
        __awaiter,
        __generator,
        __createBinding,
        __exportStar,
        __values,
        __read,
        __spread,
        __spreadArrays,
        __spreadArray,
        __await,
        __asyncGenerator,
        __asyncDelegator,
        __asyncValues,
        __makeTemplateObject,
        __importStar,
        __importDefault,
        __classPrivateFieldGet,
        __classPrivateFieldSet,
        __classPrivateFieldIn,
        __addDisposableResource,
        __disposeResources,
        __rewriteRelativeImportExtension
      };
    }
  });

  // node_modules/@forge/bridge/out/router/targets.js
  var require_targets = __commonJS({
    "node_modules/@forge/bridge/out/router/targets.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.NavigationTarget = void 0;
      exports.NavigationTarget = {
        ContentView: "contentView",
        ContentEdit: "contentEdit",
        ContentList: "contentList",
        SpaceView: "spaceView",
        Module: "module",
        UserProfile: "userProfile",
        Dashboard: "dashboard",
        Issue: "issue",
        ProjectSettingsDetails: "projectSettingsDetails"
      };
    }
  });

  // node_modules/@forge/bridge/out/errors.js
  var require_errors = __commonJS({
    "node_modules/@forge/bridge/out/errors.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.BridgeAPIError = void 0;
      var BridgeAPIError = class extends Error {
      };
      exports.BridgeAPIError = BridgeAPIError;
    }
  });

  // node_modules/@forge/bridge/out/bridge.js
  var require_bridge = __commonJS({
    "node_modules/@forge/bridge/out/bridge.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getCallBridge = void 0;
      var errors_1 = require_errors();
      function isBridgeAvailable(bridge2) {
        return !!(bridge2 === null || bridge2 === void 0 ? void 0 : bridge2.callBridge);
      }
      var getCallBridge = () => {
        if (!isBridgeAvailable(window.__bridge)) {
          throw new errors_1.BridgeAPIError(`
      Unable to establish a connection with the Custom UI bridge.
      If you are trying to run your app locally, Forge apps only work in the context of Atlassian products. Refer to https://go.atlassian.com/forge-tunneling-with-custom-ui for how to tunnel when using a local development server.
    `);
        }
        return window.__bridge.callBridge;
      };
      exports.getCallBridge = getCallBridge;
    }
  });

  // node_modules/@forge/bridge/out/utils/index.js
  var require_utils = __commonJS({
    "node_modules/@forge/bridge/out/utils/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.withRateLimiter = void 0;
      var errors_1 = require_errors();
      var withRateLimiter = (wrappedFn, maxOps, intervalInMs, exceededErrorMessage) => {
        let start = Date.now();
        let numOps = 0;
        return async (...args) => {
          const now = Date.now();
          const elapsed = now - start;
          if (elapsed > intervalInMs) {
            start = now;
            numOps = 0;
          }
          if (numOps >= maxOps) {
            throw new errors_1.BridgeAPIError(exceededErrorMessage || "Too many invocations.");
          }
          numOps = numOps + 1;
          return wrappedFn(...args);
        };
      };
      exports.withRateLimiter = withRateLimiter;
    }
  });

  // node_modules/@forge/bridge/out/invoke/invoke.js
  var require_invoke = __commonJS({
    "node_modules/@forge/bridge/out/invoke/invoke.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.invoke = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var utils_1 = require_utils();
      var callBridge = (0, bridge_1.getCallBridge)();
      var validatePayload = (payload) => {
        if (!payload)
          return;
        if (Object.values(payload).some((val) => typeof val === "function")) {
          throw new errors_1.BridgeAPIError("Passing functions as part of the payload is not supported!");
        }
      };
      var _invoke = (functionKey, payload) => {
        if (typeof functionKey !== "string") {
          throw new errors_1.BridgeAPIError("functionKey must be a string!");
        }
        validatePayload(payload);
        return callBridge("invoke", { functionKey, payload });
      };
      exports.invoke = (0, utils_1.withRateLimiter)(_invoke, 500, 1e3 * 25, "Resolver calls are rate limited at 500req/25s");
    }
  });

  // node_modules/@forge/bridge/out/invoke/index.js
  var require_invoke2 = __commonJS({
    "node_modules/@forge/bridge/out/invoke/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_invoke(), exports);
    }
  });

  // node_modules/@forge/bridge/out/invoke-remote/invoke-remote.js
  var require_invoke_remote = __commonJS({
    "node_modules/@forge/bridge/out/invoke-remote/invoke-remote.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.invokeRemote = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var utils_1 = require_utils();
      var MAX_NUM_OPERATIONS = 500;
      var OPERATION_INTERVAL_MS = 1e3 * 25;
      var callBridge = (0, bridge_1.getCallBridge)();
      var validatePayload = (payload) => {
        if (!payload)
          return;
        if (Object.values(payload).some((val) => typeof val === "function")) {
          throw new errors_1.BridgeAPIError("Passing functions as part of the payload is not supported!");
        }
      };
      var _invokeRemote = async (input) => {
        var _a;
        validatePayload(input);
        const { success, payload, error } = (_a = await callBridge("invoke", input)) !== null && _a !== void 0 ? _a : {};
        const response = { ...success ? payload : error };
        if (response && response.headers) {
          for (const header in response.headers) {
            if (Array.isArray(response.headers[header])) {
              response.headers[header] = response.headers[header].join(",");
            }
          }
        }
        return response;
      };
      exports.invokeRemote = (0, utils_1.withRateLimiter)(_invokeRemote, MAX_NUM_OPERATIONS, OPERATION_INTERVAL_MS, "Remote invocation calls are rate limited at 500req/25s");
    }
  });

  // node_modules/@forge/bridge/out/invoke-remote/index.js
  var require_invoke_remote2 = __commonJS({
    "node_modules/@forge/bridge/out/invoke-remote/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_invoke_remote(), exports);
    }
  });

  // node_modules/@forge/bridge/out/view/submit.js
  var require_submit = __commonJS({
    "node_modules/@forge/bridge/out/view/submit.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.submit = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var submit = async (payload) => {
        const success = await callBridge("submit", payload);
        if (success === false) {
          throw new errors_1.BridgeAPIError("this resource's view is not submittable.");
        }
      };
      exports.submit = submit;
    }
  });

  // node_modules/@forge/bridge/out/view/close.js
  var require_close = __commonJS({
    "node_modules/@forge/bridge/out/view/close.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.close = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var close = async (payload) => {
        try {
          const success = await callBridge("close", payload);
          if (success === false) {
            throw new errors_1.BridgeAPIError("this resource's view is not closable.");
          }
        } catch (e) {
          throw new errors_1.BridgeAPIError("this resource's view is not closable.");
        }
      };
      exports.close = close;
    }
  });

  // node_modules/@forge/bridge/out/view/refresh.js
  var require_refresh = __commonJS({
    "node_modules/@forge/bridge/out/view/refresh.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.refresh = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var refresh2 = async (payload) => {
        const success = await callBridge("refresh", payload);
        if (success === false) {
          throw new errors_1.BridgeAPIError("this resource's view is not refreshable.");
        }
      };
      exports.refresh = refresh2;
    }
  });

  // node_modules/@forge/bridge/out/view/createHistory.js
  var require_createHistory = __commonJS({
    "node_modules/@forge/bridge/out/view/createHistory.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createHistory = void 0;
      var bridge_1 = require_bridge();
      var callBridge = (0, bridge_1.getCallBridge)();
      var createHistory = async () => {
        const history = await callBridge("createHistory");
        history.listen((location) => {
          history.location = location;
        });
        return history;
      };
      exports.createHistory = createHistory;
    }
  });

  // node_modules/@forge/i18n/out/constants.js
  var require_constants = __commonJS({
    "node_modules/@forge/i18n/out/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.FORGE_SUPPORTED_LOCALE_CODES = exports.I18N_BUNDLE_FOLDER_NAME = exports.I18N_INFO_FILE_NAME = void 0;
      exports.I18N_INFO_FILE_NAME = "i18n-info.json";
      exports.I18N_BUNDLE_FOLDER_NAME = "__LOCALES__";
      exports.FORGE_SUPPORTED_LOCALE_CODES = [
        "zh-CN",
        "zh-TW",
        "cs-CZ",
        "da-DK",
        "nl-NL",
        "en-US",
        "en-GB",
        "et-EE",
        "fi-FI",
        "fr-FR",
        "de-DE",
        "hu-HU",
        "is-IS",
        "it-IT",
        "ja-JP",
        "ko-KR",
        "no-NO",
        "pl-PL",
        "pt-BR",
        "pt-PT",
        "ro-RO",
        "ru-RU",
        "sk-SK",
        "tr-TR",
        "es-ES",
        "sv-SE"
      ];
    }
  });

  // node_modules/@forge/i18n/out/translationsGetter.js
  var require_translationsGetter = __commonJS({
    "node_modules/@forge/i18n/out/translationsGetter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.TranslationsGetter = exports.TranslationGetterError = void 0;
      var pushIfNotExists = (array, item) => {
        if (!array.includes(item)) {
          array.push(item);
        }
      };
      var TranslationGetterError = class extends Error {
        constructor(message) {
          super(message);
          this.name = "TranslationGetterError";
        }
      };
      exports.TranslationGetterError = TranslationGetterError;
      var TranslationsGetter = class {
        constructor(resourcesAccessor) {
          __publicField(this, "resourcesAccessor");
          __publicField(this, "i18nInfoConfig", null);
          __publicField(this, "translationResources", /* @__PURE__ */ new Map());
          this.resourcesAccessor = resourcesAccessor;
        }
        async getTranslations(locale, options = { fallback: true }) {
          const i18nInfoConfig = await this.getI18nInfoConfig();
          const { fallback } = options;
          if (!fallback) {
            let translationResource;
            if (i18nInfoConfig.locales.includes(locale)) {
              translationResource = await this.getTranslationResource(locale);
            }
            return {
              translations: translationResource ?? null,
              locale
            };
          }
          for (const targetLocale of this.getLocaleLookupOrder(locale, i18nInfoConfig)) {
            const translationResource = await this.getTranslationResource(targetLocale);
            if (translationResource) {
              return {
                translations: translationResource,
                locale: targetLocale
              };
            }
          }
          return {
            translations: null,
            locale
          };
        }
        async getTranslationsByLocaleLookupOrder(locale) {
          const i18nInfoConfig = await this.getI18nInfoConfig();
          const lookupOrder = this.getLocaleLookupOrder(locale, i18nInfoConfig);
          return await Promise.all(lookupOrder.map(async (targetLocale) => {
            const translationResource = await this.getTranslationResource(targetLocale);
            return {
              locale: targetLocale,
              translations: translationResource
            };
          }));
        }
        reset() {
          this.i18nInfoConfig = null;
          this.translationResources.clear();
        }
        async getTranslationResource(locale) {
          let resource = this.translationResources.get(locale);
          if (!resource) {
            try {
              resource = await this.resourcesAccessor.getTranslationResource(locale);
              this.translationResources.set(locale, resource);
            } catch (error) {
              if (error instanceof TranslationGetterError) {
                throw error;
              }
              throw new TranslationGetterError(`Failed to get translation resource for locale: ${locale}`);
            }
          }
          return resource;
        }
        async getI18nInfoConfig() {
          if (!this.i18nInfoConfig) {
            try {
              this.i18nInfoConfig = await this.resourcesAccessor.getI18nInfoConfig();
            } catch (error) {
              if (error instanceof TranslationGetterError) {
                throw error;
              }
              throw new TranslationGetterError("Failed to get i18n info config");
            }
          }
          return this.i18nInfoConfig;
        }
        getLocaleLookupOrder(locale, config) {
          const { locales, fallback } = config;
          const lookupOrder = [locale];
          const fallbackLocales = fallback[locale];
          if (fallbackLocales && Array.isArray(fallbackLocales) && fallbackLocales.length > 0) {
            lookupOrder.push(...fallbackLocales);
          }
          pushIfNotExists(lookupOrder, config.fallback.default);
          return lookupOrder.filter((locale2) => locales.includes(locale2));
        }
      };
      exports.TranslationsGetter = TranslationsGetter;
    }
  });

  // node_modules/lodash/isArray.js
  var require_isArray = __commonJS({
    "node_modules/lodash/isArray.js"(exports, module) {
      var isArray = Array.isArray;
      module.exports = isArray;
    }
  });

  // node_modules/lodash/_freeGlobal.js
  var require_freeGlobal = __commonJS({
    "node_modules/lodash/_freeGlobal.js"(exports, module) {
      var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
      module.exports = freeGlobal;
    }
  });

  // node_modules/lodash/_root.js
  var require_root = __commonJS({
    "node_modules/lodash/_root.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeSelf = typeof self == "object" && self && self.Object === Object && self;
      var root = freeGlobal || freeSelf || Function("return this")();
      module.exports = root;
    }
  });

  // node_modules/lodash/_Symbol.js
  var require_Symbol = __commonJS({
    "node_modules/lodash/_Symbol.js"(exports, module) {
      var root = require_root();
      var Symbol2 = root.Symbol;
      module.exports = Symbol2;
    }
  });

  // node_modules/lodash/_getRawTag.js
  var require_getRawTag = __commonJS({
    "node_modules/lodash/_getRawTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var nativeObjectToString = objectProto.toString;
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function getRawTag(value) {
        var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
        try {
          value[symToStringTag] = void 0;
          var unmasked = true;
        } catch (e) {
        }
        var result = nativeObjectToString.call(value);
        if (unmasked) {
          if (isOwn) {
            value[symToStringTag] = tag;
          } else {
            delete value[symToStringTag];
          }
        }
        return result;
      }
      module.exports = getRawTag;
    }
  });

  // node_modules/lodash/_objectToString.js
  var require_objectToString = __commonJS({
    "node_modules/lodash/_objectToString.js"(exports, module) {
      var objectProto = Object.prototype;
      var nativeObjectToString = objectProto.toString;
      function objectToString(value) {
        return nativeObjectToString.call(value);
      }
      module.exports = objectToString;
    }
  });

  // node_modules/lodash/_baseGetTag.js
  var require_baseGetTag = __commonJS({
    "node_modules/lodash/_baseGetTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var getRawTag = require_getRawTag();
      var objectToString = require_objectToString();
      var nullTag = "[object Null]";
      var undefinedTag = "[object Undefined]";
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function baseGetTag(value) {
        if (value == null) {
          return value === void 0 ? undefinedTag : nullTag;
        }
        return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
      }
      module.exports = baseGetTag;
    }
  });

  // node_modules/lodash/isObjectLike.js
  var require_isObjectLike = __commonJS({
    "node_modules/lodash/isObjectLike.js"(exports, module) {
      function isObjectLike(value) {
        return value != null && typeof value == "object";
      }
      module.exports = isObjectLike;
    }
  });

  // node_modules/lodash/isSymbol.js
  var require_isSymbol = __commonJS({
    "node_modules/lodash/isSymbol.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObjectLike = require_isObjectLike();
      var symbolTag = "[object Symbol]";
      function isSymbol(value) {
        return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
      }
      module.exports = isSymbol;
    }
  });

  // node_modules/lodash/_isKey.js
  var require_isKey = __commonJS({
    "node_modules/lodash/_isKey.js"(exports, module) {
      var isArray = require_isArray();
      var isSymbol = require_isSymbol();
      var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
      var reIsPlainProp = /^\w*$/;
      function isKey(value, object) {
        if (isArray(value)) {
          return false;
        }
        var type = typeof value;
        if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) {
          return true;
        }
        return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
      }
      module.exports = isKey;
    }
  });

  // node_modules/lodash/isObject.js
  var require_isObject = __commonJS({
    "node_modules/lodash/isObject.js"(exports, module) {
      function isObject(value) {
        var type = typeof value;
        return value != null && (type == "object" || type == "function");
      }
      module.exports = isObject;
    }
  });

  // node_modules/lodash/isFunction.js
  var require_isFunction = __commonJS({
    "node_modules/lodash/isFunction.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObject = require_isObject();
      var asyncTag = "[object AsyncFunction]";
      var funcTag = "[object Function]";
      var genTag = "[object GeneratorFunction]";
      var proxyTag = "[object Proxy]";
      function isFunction(value) {
        if (!isObject(value)) {
          return false;
        }
        var tag = baseGetTag(value);
        return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
      }
      module.exports = isFunction;
    }
  });

  // node_modules/lodash/_coreJsData.js
  var require_coreJsData = __commonJS({
    "node_modules/lodash/_coreJsData.js"(exports, module) {
      var root = require_root();
      var coreJsData = root["__core-js_shared__"];
      module.exports = coreJsData;
    }
  });

  // node_modules/lodash/_isMasked.js
  var require_isMasked = __commonJS({
    "node_modules/lodash/_isMasked.js"(exports, module) {
      var coreJsData = require_coreJsData();
      var maskSrcKey = function() {
        var uid2 = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
        return uid2 ? "Symbol(src)_1." + uid2 : "";
      }();
      function isMasked(func) {
        return !!maskSrcKey && maskSrcKey in func;
      }
      module.exports = isMasked;
    }
  });

  // node_modules/lodash/_toSource.js
  var require_toSource = __commonJS({
    "node_modules/lodash/_toSource.js"(exports, module) {
      var funcProto = Function.prototype;
      var funcToString = funcProto.toString;
      function toSource(func) {
        if (func != null) {
          try {
            return funcToString.call(func);
          } catch (e) {
          }
          try {
            return func + "";
          } catch (e) {
          }
        }
        return "";
      }
      module.exports = toSource;
    }
  });

  // node_modules/lodash/_baseIsNative.js
  var require_baseIsNative = __commonJS({
    "node_modules/lodash/_baseIsNative.js"(exports, module) {
      var isFunction = require_isFunction();
      var isMasked = require_isMasked();
      var isObject = require_isObject();
      var toSource = require_toSource();
      var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
      var reIsHostCtor = /^\[object .+?Constructor\]$/;
      var funcProto = Function.prototype;
      var objectProto = Object.prototype;
      var funcToString = funcProto.toString;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var reIsNative = RegExp(
        "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
      );
      function baseIsNative(value) {
        if (!isObject(value) || isMasked(value)) {
          return false;
        }
        var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
        return pattern.test(toSource(value));
      }
      module.exports = baseIsNative;
    }
  });

  // node_modules/lodash/_getValue.js
  var require_getValue = __commonJS({
    "node_modules/lodash/_getValue.js"(exports, module) {
      function getValue(object, key) {
        return object == null ? void 0 : object[key];
      }
      module.exports = getValue;
    }
  });

  // node_modules/lodash/_getNative.js
  var require_getNative = __commonJS({
    "node_modules/lodash/_getNative.js"(exports, module) {
      var baseIsNative = require_baseIsNative();
      var getValue = require_getValue();
      function getNative(object, key) {
        var value = getValue(object, key);
        return baseIsNative(value) ? value : void 0;
      }
      module.exports = getNative;
    }
  });

  // node_modules/lodash/_nativeCreate.js
  var require_nativeCreate = __commonJS({
    "node_modules/lodash/_nativeCreate.js"(exports, module) {
      var getNative = require_getNative();
      var nativeCreate = getNative(Object, "create");
      module.exports = nativeCreate;
    }
  });

  // node_modules/lodash/_hashClear.js
  var require_hashClear = __commonJS({
    "node_modules/lodash/_hashClear.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      function hashClear() {
        this.__data__ = nativeCreate ? nativeCreate(null) : {};
        this.size = 0;
      }
      module.exports = hashClear;
    }
  });

  // node_modules/lodash/_hashDelete.js
  var require_hashDelete = __commonJS({
    "node_modules/lodash/_hashDelete.js"(exports, module) {
      function hashDelete(key) {
        var result = this.has(key) && delete this.__data__[key];
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = hashDelete;
    }
  });

  // node_modules/lodash/_hashGet.js
  var require_hashGet = __commonJS({
    "node_modules/lodash/_hashGet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashGet(key) {
        var data = this.__data__;
        if (nativeCreate) {
          var result = data[key];
          return result === HASH_UNDEFINED ? void 0 : result;
        }
        return hasOwnProperty.call(data, key) ? data[key] : void 0;
      }
      module.exports = hashGet;
    }
  });

  // node_modules/lodash/_hashHas.js
  var require_hashHas = __commonJS({
    "node_modules/lodash/_hashHas.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      function hashHas(key) {
        var data = this.__data__;
        return nativeCreate ? data[key] !== void 0 : hasOwnProperty.call(data, key);
      }
      module.exports = hashHas;
    }
  });

  // node_modules/lodash/_hashSet.js
  var require_hashSet = __commonJS({
    "node_modules/lodash/_hashSet.js"(exports, module) {
      var nativeCreate = require_nativeCreate();
      var HASH_UNDEFINED = "__lodash_hash_undefined__";
      function hashSet(key, value) {
        var data = this.__data__;
        this.size += this.has(key) ? 0 : 1;
        data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
        return this;
      }
      module.exports = hashSet;
    }
  });

  // node_modules/lodash/_Hash.js
  var require_Hash = __commonJS({
    "node_modules/lodash/_Hash.js"(exports, module) {
      var hashClear = require_hashClear();
      var hashDelete = require_hashDelete();
      var hashGet = require_hashGet();
      var hashHas = require_hashHas();
      var hashSet = require_hashSet();
      function Hash(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      Hash.prototype.clear = hashClear;
      Hash.prototype["delete"] = hashDelete;
      Hash.prototype.get = hashGet;
      Hash.prototype.has = hashHas;
      Hash.prototype.set = hashSet;
      module.exports = Hash;
    }
  });

  // node_modules/lodash/_listCacheClear.js
  var require_listCacheClear = __commonJS({
    "node_modules/lodash/_listCacheClear.js"(exports, module) {
      function listCacheClear() {
        this.__data__ = [];
        this.size = 0;
      }
      module.exports = listCacheClear;
    }
  });

  // node_modules/lodash/eq.js
  var require_eq = __commonJS({
    "node_modules/lodash/eq.js"(exports, module) {
      function eq(value, other) {
        return value === other || value !== value && other !== other;
      }
      module.exports = eq;
    }
  });

  // node_modules/lodash/_assocIndexOf.js
  var require_assocIndexOf = __commonJS({
    "node_modules/lodash/_assocIndexOf.js"(exports, module) {
      var eq = require_eq();
      function assocIndexOf(array, key) {
        var length = array.length;
        while (length--) {
          if (eq(array[length][0], key)) {
            return length;
          }
        }
        return -1;
      }
      module.exports = assocIndexOf;
    }
  });

  // node_modules/lodash/_listCacheDelete.js
  var require_listCacheDelete = __commonJS({
    "node_modules/lodash/_listCacheDelete.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      var arrayProto = Array.prototype;
      var splice = arrayProto.splice;
      function listCacheDelete(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          return false;
        }
        var lastIndex = data.length - 1;
        if (index == lastIndex) {
          data.pop();
        } else {
          splice.call(data, index, 1);
        }
        --this.size;
        return true;
      }
      module.exports = listCacheDelete;
    }
  });

  // node_modules/lodash/_listCacheGet.js
  var require_listCacheGet = __commonJS({
    "node_modules/lodash/_listCacheGet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheGet(key) {
        var data = this.__data__, index = assocIndexOf(data, key);
        return index < 0 ? void 0 : data[index][1];
      }
      module.exports = listCacheGet;
    }
  });

  // node_modules/lodash/_listCacheHas.js
  var require_listCacheHas = __commonJS({
    "node_modules/lodash/_listCacheHas.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheHas(key) {
        return assocIndexOf(this.__data__, key) > -1;
      }
      module.exports = listCacheHas;
    }
  });

  // node_modules/lodash/_listCacheSet.js
  var require_listCacheSet = __commonJS({
    "node_modules/lodash/_listCacheSet.js"(exports, module) {
      var assocIndexOf = require_assocIndexOf();
      function listCacheSet(key, value) {
        var data = this.__data__, index = assocIndexOf(data, key);
        if (index < 0) {
          ++this.size;
          data.push([key, value]);
        } else {
          data[index][1] = value;
        }
        return this;
      }
      module.exports = listCacheSet;
    }
  });

  // node_modules/lodash/_ListCache.js
  var require_ListCache = __commonJS({
    "node_modules/lodash/_ListCache.js"(exports, module) {
      var listCacheClear = require_listCacheClear();
      var listCacheDelete = require_listCacheDelete();
      var listCacheGet = require_listCacheGet();
      var listCacheHas = require_listCacheHas();
      var listCacheSet = require_listCacheSet();
      function ListCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      ListCache.prototype.clear = listCacheClear;
      ListCache.prototype["delete"] = listCacheDelete;
      ListCache.prototype.get = listCacheGet;
      ListCache.prototype.has = listCacheHas;
      ListCache.prototype.set = listCacheSet;
      module.exports = ListCache;
    }
  });

  // node_modules/lodash/_Map.js
  var require_Map = __commonJS({
    "node_modules/lodash/_Map.js"(exports, module) {
      var getNative = require_getNative();
      var root = require_root();
      var Map2 = getNative(root, "Map");
      module.exports = Map2;
    }
  });

  // node_modules/lodash/_mapCacheClear.js
  var require_mapCacheClear = __commonJS({
    "node_modules/lodash/_mapCacheClear.js"(exports, module) {
      var Hash = require_Hash();
      var ListCache = require_ListCache();
      var Map2 = require_Map();
      function mapCacheClear() {
        this.size = 0;
        this.__data__ = {
          "hash": new Hash(),
          "map": new (Map2 || ListCache)(),
          "string": new Hash()
        };
      }
      module.exports = mapCacheClear;
    }
  });

  // node_modules/lodash/_isKeyable.js
  var require_isKeyable = __commonJS({
    "node_modules/lodash/_isKeyable.js"(exports, module) {
      function isKeyable(value) {
        var type = typeof value;
        return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
      }
      module.exports = isKeyable;
    }
  });

  // node_modules/lodash/_getMapData.js
  var require_getMapData = __commonJS({
    "node_modules/lodash/_getMapData.js"(exports, module) {
      var isKeyable = require_isKeyable();
      function getMapData(map, key) {
        var data = map.__data__;
        return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
      }
      module.exports = getMapData;
    }
  });

  // node_modules/lodash/_mapCacheDelete.js
  var require_mapCacheDelete = __commonJS({
    "node_modules/lodash/_mapCacheDelete.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheDelete(key) {
        var result = getMapData(this, key)["delete"](key);
        this.size -= result ? 1 : 0;
        return result;
      }
      module.exports = mapCacheDelete;
    }
  });

  // node_modules/lodash/_mapCacheGet.js
  var require_mapCacheGet = __commonJS({
    "node_modules/lodash/_mapCacheGet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheGet(key) {
        return getMapData(this, key).get(key);
      }
      module.exports = mapCacheGet;
    }
  });

  // node_modules/lodash/_mapCacheHas.js
  var require_mapCacheHas = __commonJS({
    "node_modules/lodash/_mapCacheHas.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheHas(key) {
        return getMapData(this, key).has(key);
      }
      module.exports = mapCacheHas;
    }
  });

  // node_modules/lodash/_mapCacheSet.js
  var require_mapCacheSet = __commonJS({
    "node_modules/lodash/_mapCacheSet.js"(exports, module) {
      var getMapData = require_getMapData();
      function mapCacheSet(key, value) {
        var data = getMapData(this, key), size = data.size;
        data.set(key, value);
        this.size += data.size == size ? 0 : 1;
        return this;
      }
      module.exports = mapCacheSet;
    }
  });

  // node_modules/lodash/_MapCache.js
  var require_MapCache = __commonJS({
    "node_modules/lodash/_MapCache.js"(exports, module) {
      var mapCacheClear = require_mapCacheClear();
      var mapCacheDelete = require_mapCacheDelete();
      var mapCacheGet = require_mapCacheGet();
      var mapCacheHas = require_mapCacheHas();
      var mapCacheSet = require_mapCacheSet();
      function MapCache(entries) {
        var index = -1, length = entries == null ? 0 : entries.length;
        this.clear();
        while (++index < length) {
          var entry = entries[index];
          this.set(entry[0], entry[1]);
        }
      }
      MapCache.prototype.clear = mapCacheClear;
      MapCache.prototype["delete"] = mapCacheDelete;
      MapCache.prototype.get = mapCacheGet;
      MapCache.prototype.has = mapCacheHas;
      MapCache.prototype.set = mapCacheSet;
      module.exports = MapCache;
    }
  });

  // node_modules/lodash/memoize.js
  var require_memoize = __commonJS({
    "node_modules/lodash/memoize.js"(exports, module) {
      var MapCache = require_MapCache();
      var FUNC_ERROR_TEXT = "Expected a function";
      function memoize(func, resolver) {
        if (typeof func != "function" || resolver != null && typeof resolver != "function") {
          throw new TypeError(FUNC_ERROR_TEXT);
        }
        var memoized = function() {
          var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
          if (cache.has(key)) {
            return cache.get(key);
          }
          var result = func.apply(this, args);
          memoized.cache = cache.set(key, result) || cache;
          return result;
        };
        memoized.cache = new (memoize.Cache || MapCache)();
        return memoized;
      }
      memoize.Cache = MapCache;
      module.exports = memoize;
    }
  });

  // node_modules/lodash/_memoizeCapped.js
  var require_memoizeCapped = __commonJS({
    "node_modules/lodash/_memoizeCapped.js"(exports, module) {
      var memoize = require_memoize();
      var MAX_MEMOIZE_SIZE = 500;
      function memoizeCapped(func) {
        var result = memoize(func, function(key) {
          if (cache.size === MAX_MEMOIZE_SIZE) {
            cache.clear();
          }
          return key;
        });
        var cache = result.cache;
        return result;
      }
      module.exports = memoizeCapped;
    }
  });

  // node_modules/lodash/_stringToPath.js
  var require_stringToPath = __commonJS({
    "node_modules/lodash/_stringToPath.js"(exports, module) {
      var memoizeCapped = require_memoizeCapped();
      var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
      var reEscapeChar = /\\(\\)?/g;
      var stringToPath = memoizeCapped(function(string) {
        var result = [];
        if (string.charCodeAt(0) === 46) {
          result.push("");
        }
        string.replace(rePropName, function(match, number, quote, subString) {
          result.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
        });
        return result;
      });
      module.exports = stringToPath;
    }
  });

  // node_modules/lodash/_arrayMap.js
  var require_arrayMap = __commonJS({
    "node_modules/lodash/_arrayMap.js"(exports, module) {
      function arrayMap(array, iteratee) {
        var index = -1, length = array == null ? 0 : array.length, result = Array(length);
        while (++index < length) {
          result[index] = iteratee(array[index], index, array);
        }
        return result;
      }
      module.exports = arrayMap;
    }
  });

  // node_modules/lodash/_baseToString.js
  var require_baseToString = __commonJS({
    "node_modules/lodash/_baseToString.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var arrayMap = require_arrayMap();
      var isArray = require_isArray();
      var isSymbol = require_isSymbol();
      var INFINITY = 1 / 0;
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolToString = symbolProto ? symbolProto.toString : void 0;
      function baseToString(value) {
        if (typeof value == "string") {
          return value;
        }
        if (isArray(value)) {
          return arrayMap(value, baseToString) + "";
        }
        if (isSymbol(value)) {
          return symbolToString ? symbolToString.call(value) : "";
        }
        var result = value + "";
        return result == "0" && 1 / value == -INFINITY ? "-0" : result;
      }
      module.exports = baseToString;
    }
  });

  // node_modules/lodash/toString.js
  var require_toString = __commonJS({
    "node_modules/lodash/toString.js"(exports, module) {
      var baseToString = require_baseToString();
      function toString(value) {
        return value == null ? "" : baseToString(value);
      }
      module.exports = toString;
    }
  });

  // node_modules/lodash/_castPath.js
  var require_castPath = __commonJS({
    "node_modules/lodash/_castPath.js"(exports, module) {
      var isArray = require_isArray();
      var isKey = require_isKey();
      var stringToPath = require_stringToPath();
      var toString = require_toString();
      function castPath(value, object) {
        if (isArray(value)) {
          return value;
        }
        return isKey(value, object) ? [value] : stringToPath(toString(value));
      }
      module.exports = castPath;
    }
  });

  // node_modules/lodash/_toKey.js
  var require_toKey = __commonJS({
    "node_modules/lodash/_toKey.js"(exports, module) {
      var isSymbol = require_isSymbol();
      var INFINITY = 1 / 0;
      function toKey(value) {
        if (typeof value == "string" || isSymbol(value)) {
          return value;
        }
        var result = value + "";
        return result == "0" && 1 / value == -INFINITY ? "-0" : result;
      }
      module.exports = toKey;
    }
  });

  // node_modules/lodash/_baseGet.js
  var require_baseGet = __commonJS({
    "node_modules/lodash/_baseGet.js"(exports, module) {
      var castPath = require_castPath();
      var toKey = require_toKey();
      function baseGet(object, path) {
        path = castPath(path, object);
        var index = 0, length = path.length;
        while (object != null && index < length) {
          object = object[toKey(path[index++])];
        }
        return index && index == length ? object : void 0;
      }
      module.exports = baseGet;
    }
  });

  // node_modules/lodash/get.js
  var require_get = __commonJS({
    "node_modules/lodash/get.js"(exports, module) {
      var baseGet = require_baseGet();
      function get(object, path, defaultValue) {
        var result = object == null ? void 0 : baseGet(object, path);
        return result === void 0 ? defaultValue : result;
      }
      module.exports = get;
    }
  });

  // node_modules/@forge/i18n/out/translationValueGetter.js
  var require_translationValueGetter = __commonJS({
    "node_modules/@forge/i18n/out/translationValueGetter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getTranslationValueFromContent = exports.getTranslationValue = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var get_1 = tslib_1.__importDefault(require_get());
      var getTranslationValue = (translationLookup, i18nKey, locale) => {
        const translation = translationLookup[locale];
        if (!translation) {
          return null;
        }
        return (0, exports.getTranslationValueFromContent)(translation, i18nKey);
      };
      exports.getTranslationValue = getTranslationValue;
      var getTranslationValueFromContent = (translationContent, i18nKey) => {
        let translationValue = translationContent[i18nKey];
        if (!translationValue) {
          const keyTokens = i18nKey.split(".");
          if (keyTokens.length > 1) {
            translationValue = (0, get_1.default)(translationContent, keyTokens, null);
          }
        }
        return typeof translationValue === "string" ? translationValue : null;
      };
      exports.getTranslationValueFromContent = getTranslationValueFromContent;
    }
  });

  // node_modules/@forge/i18n/out/translator.js
  var require_translator = __commonJS({
    "node_modules/@forge/i18n/out/translator.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Translator = void 0;
      var translationValueGetter_1 = require_translationValueGetter();
      var Translator = class {
        constructor(locale, translationsGetter) {
          __publicField(this, "locale");
          __publicField(this, "translationsGetter");
          __publicField(this, "localeLookupOrderedTranslations", null);
          __publicField(this, "cache", /* @__PURE__ */ new Map());
          this.locale = locale;
          this.translationsGetter = translationsGetter;
        }
        async init() {
          this.localeLookupOrderedTranslations = await this.translationsGetter.getTranslationsByLocaleLookupOrder(this.locale);
        }
        translate(i18nKey) {
          if (!this.localeLookupOrderedTranslations) {
            throw new Error("TranslationLookup not initialized");
          }
          let result = this.cache.get(i18nKey);
          if (result === void 0) {
            for (const { translations } of this.localeLookupOrderedTranslations) {
              const translationValue = (0, translationValueGetter_1.getTranslationValueFromContent)(translations, i18nKey);
              if (translationValue !== null) {
                result = translationValue;
                break;
              }
            }
            result = result ?? null;
            this.cache.set(i18nKey, result);
          }
          return result;
        }
      };
      exports.Translator = Translator;
    }
  });

  // node_modules/@forge/i18n/out/ensureLocale.js
  var require_ensureLocale = __commonJS({
    "node_modules/@forge/i18n/out/ensureLocale.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.ensureLocale = void 0;
      var constants_1 = require_constants();
      var forgeSupportedLocaleCodesSet = new Set(constants_1.FORGE_SUPPORTED_LOCALE_CODES);
      var localeFallbacks = {
        "en-UK": "en-GB",
        "nb-NO": "no-NO"
      };
      var languageToLocaleCodeMap = constants_1.FORGE_SUPPORTED_LOCALE_CODES.reduce((agg, code) => {
        const [lng] = code.split("-");
        if (!agg[lng]) {
          agg[lng] = code;
        }
        return agg;
      }, {
        nb: "no-NO",
        pt: "pt-PT"
      });
      var ensureLocale = (rawLocale) => {
        const locale = rawLocale.replace("_", "-");
        if (forgeSupportedLocaleCodesSet.has(locale)) {
          return locale;
        }
        return languageToLocaleCodeMap[locale] ?? localeFallbacks[locale] ?? null;
      };
      exports.ensureLocale = ensureLocale;
    }
  });

  // node_modules/@forge/i18n/out/moduleI18nHelper.js
  var require_moduleI18nHelper = __commonJS({
    "node_modules/@forge/i18n/out/moduleI18nHelper.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.extractI18nPropertiesFromModules = exports.extractI18nKeysFromModules = exports.getI18nSupportedModuleEntries = void 0;
      var isObject = (value) => {
        return typeof value === "object" && value !== null && !Array.isArray(value);
      };
      var isI18nValue = (value) => {
        return typeof value?.i18n === "string";
      };
      var isConnectModuleKey = (moduleKey) => moduleKey.startsWith("connect-");
      var isCoreModuleKey = (moduleKey) => moduleKey.startsWith("core:");
      var getI18nKeysFromObject = (obj) => {
        const visited = /* @__PURE__ */ new Set();
        const visit = (value, i18nPath) => {
          if (!isObject(value) || visited.has(value)) {
            return [];
          }
          visited.add(value);
          return Object.entries(value).flatMap(([propKey, propValue]) => {
            const currentPath = [...i18nPath, propKey];
            if (isI18nValue(propValue)) {
              return [{ propertyPath: currentPath, key: propValue.i18n }];
            } else if (Array.isArray(propValue)) {
              return propValue.flatMap((item) => visit(item, currentPath));
            }
            return visit(propValue, currentPath);
          });
        };
        return visit(obj, []);
      };
      var getI18nSupportedModuleEntries = (modules) => {
        return Object.entries(modules).flatMap(([moduleKey, moduleEntries]) => {
          if (!isConnectModuleKey(moduleKey) && !isCoreModuleKey(moduleKey) && moduleEntries && Array.isArray(moduleEntries) && moduleEntries.length > 0) {
            return moduleEntries.map((moduleEntry) => [moduleEntry, moduleKey]);
          }
          return [];
        });
      };
      exports.getI18nSupportedModuleEntries = getI18nSupportedModuleEntries;
      var extractI18nKeysFromModules = (modules) => {
        const i18nKeys = /* @__PURE__ */ new Set();
        for (const moduleEntry of (0, exports.getI18nSupportedModuleEntries)(modules)) {
          const i18nKeysForEntryValue = getI18nKeysFromObject(moduleEntry[0]);
          for (const { key } of i18nKeysForEntryValue) {
            i18nKeys.add(key);
          }
        }
        return i18nKeys.size > 0 ? Array.from(i18nKeys) : [];
      };
      exports.extractI18nKeysFromModules = extractI18nKeysFromModules;
      var extractI18nPropertiesFromModules = (modules) => {
        const moduleI18nProperties = [];
        for (const moduleEntry of (0, exports.getI18nSupportedModuleEntries)(modules)) {
          const i18nKeysForEntryValue = getI18nKeysFromObject(moduleEntry[0]);
          for (const i18nObj of i18nKeysForEntryValue) {
            moduleI18nProperties.push({ moduleName: moduleEntry[1], ...i18nObj });
          }
        }
        return moduleI18nProperties;
      };
      exports.extractI18nPropertiesFromModules = extractI18nPropertiesFromModules;
    }
  });

  // node_modules/@forge/i18n/out/types.js
  var require_types = __commonJS({
    "node_modules/@forge/i18n/out/types.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
    }
  });

  // node_modules/@forge/i18n/out/index.js
  var require_out = __commonJS({
    "node_modules/@forge/i18n/out/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getI18nSupportedModuleEntries = exports.extractI18nPropertiesFromModules = exports.extractI18nKeysFromModules = exports.getTranslationValue = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_constants(), exports);
      tslib_1.__exportStar(require_translationsGetter(), exports);
      tslib_1.__exportStar(require_translator(), exports);
      tslib_1.__exportStar(require_ensureLocale(), exports);
      var translationValueGetter_1 = require_translationValueGetter();
      Object.defineProperty(exports, "getTranslationValue", { enumerable: true, get: function() {
        return translationValueGetter_1.getTranslationValue;
      } });
      var moduleI18nHelper_1 = require_moduleI18nHelper();
      Object.defineProperty(exports, "extractI18nKeysFromModules", { enumerable: true, get: function() {
        return moduleI18nHelper_1.extractI18nKeysFromModules;
      } });
      Object.defineProperty(exports, "extractI18nPropertiesFromModules", { enumerable: true, get: function() {
        return moduleI18nHelper_1.extractI18nPropertiesFromModules;
      } });
      Object.defineProperty(exports, "getI18nSupportedModuleEntries", { enumerable: true, get: function() {
        return moduleI18nHelper_1.getI18nSupportedModuleEntries;
      } });
      tslib_1.__exportStar(require_types(), exports);
    }
  });

  // node_modules/@forge/bridge/out/view/getContext.js
  var require_getContext = __commonJS({
    "node_modules/@forge/bridge/out/view/getContext.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getContext = void 0;
      var bridge_1 = require_bridge();
      var i18n_1 = require_out();
      var callBridge = (0, bridge_1.getCallBridge)();
      var getContext = async () => {
        var _a;
        const context = await callBridge("getContext");
        const locale = context === null || context === void 0 ? void 0 : context.locale;
        if (locale) {
          context.locale = (_a = (0, i18n_1.ensureLocale)(locale)) !== null && _a !== void 0 ? _a : locale;
        }
        return context;
      };
      exports.getContext = getContext;
    }
  });

  // node_modules/@forge/bridge/out/view/changeWindowTitle.js
  var require_changeWindowTitle = __commonJS({
    "node_modules/@forge/bridge/out/view/changeWindowTitle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.changeWindowTitle = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var changeWindowTitle = async (title) => {
        try {
          await callBridge("changeWindowTitle", title);
        } catch (e) {
          throw new errors_1.BridgeAPIError("the window title wasn't changed due to error.");
        }
      };
      exports.changeWindowTitle = changeWindowTitle;
    }
  });

  // node_modules/@forge/bridge/out/view/theme.js
  var require_theme = __commonJS({
    "node_modules/@forge/bridge/out/view/theme.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.theme = void 0;
      var bridge_1 = require_bridge();
      var callBridge = (0, bridge_1.getCallBridge)();
      exports.theme = {
        enable: () => callBridge("enableTheming")
      };
    }
  });

  // node_modules/@forge/bridge/out/view/view.js
  var require_view = __commonJS({
    "node_modules/@forge/bridge/out/view/view.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.view = void 0;
      var submit_1 = require_submit();
      var close_1 = require_close();
      var refresh_1 = require_refresh();
      var createHistory_1 = require_createHistory();
      var getContext_1 = require_getContext();
      var changeWindowTitle_1 = require_changeWindowTitle();
      var theme_1 = require_theme();
      exports.view = {
        submit: submit_1.submit,
        close: close_1.close,
        refresh: refresh_1.refresh,
        createHistory: createHistory_1.createHistory,
        getContext: getContext_1.getContext,
        theme: theme_1.theme,
        changeWindowTitle: changeWindowTitle_1.changeWindowTitle
      };
    }
  });

  // node_modules/@forge/bridge/out/view/index.js
  var require_view2 = __commonJS({
    "node_modules/@forge/bridge/out/view/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_view(), exports);
    }
  });

  // node_modules/@forge/bridge/out/router/router.js
  var require_router = __commonJS({
    "node_modules/@forge/bridge/out/router/router.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.router = void 0;
      var bridge_1 = require_bridge();
      var callBridge = (0, bridge_1.getCallBridge)();
      var navigate = async (location) => {
        if (typeof location === "string") {
          return callBridge("navigate", { url: location, type: "same-tab" });
        } else {
          if (!(location === null || location === void 0 ? void 0 : location.target)) {
            throw new Error("target is required for navigation");
          }
          return callBridge("navigate", { ...location, type: "same-tab" });
        }
      };
      var open = async (location) => {
        if (typeof location === "string") {
          return callBridge("navigate", { url: location, type: "new-tab" });
        } else {
          if (!(location === null || location === void 0 ? void 0 : location.target)) {
            throw new Error("target is required for navigation");
          }
          return callBridge("navigate", { ...location, type: "new-tab" });
        }
      };
      var reload = async () => callBridge("reload");
      exports.router = {
        navigate,
        open,
        reload
      };
    }
  });

  // node_modules/@forge/bridge/out/router/index.js
  var require_router2 = __commonJS({
    "node_modules/@forge/bridge/out/router/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_router(), exports);
    }
  });

  // node_modules/@forge/bridge/out/modal/modal.js
  var require_modal = __commonJS({
    "node_modules/@forge/bridge/out/modal/modal.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Modal = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var noop = () => {
      };
      var Modal = class {
        constructor(opts) {
          var _a, _b;
          this.resource = (opts === null || opts === void 0 ? void 0 : opts.resource) || null;
          this.onClose = (opts === null || opts === void 0 ? void 0 : opts.onClose) || noop;
          this.size = (opts === null || opts === void 0 ? void 0 : opts.size) || "medium";
          this.context = (opts === null || opts === void 0 ? void 0 : opts.context) || {};
          this.closeOnEscape = (_a = opts === null || opts === void 0 ? void 0 : opts.closeOnEscape) !== null && _a !== void 0 ? _a : true;
          this.closeOnOverlayClick = (_b = opts === null || opts === void 0 ? void 0 : opts.closeOnOverlayClick) !== null && _b !== void 0 ? _b : true;
        }
        async open() {
          try {
            const success = await callBridge("openModal", {
              resource: this.resource,
              onClose: this.onClose,
              size: this.size,
              context: this.context,
              closeOnEscape: this.closeOnEscape,
              closeOnOverlayClick: this.closeOnOverlayClick
            });
            if (success === false) {
              throw new errors_1.BridgeAPIError("Unable to open modal.");
            }
          } catch (err) {
            throw new errors_1.BridgeAPIError("Unable to open modal.");
          }
        }
      };
      exports.Modal = Modal;
    }
  });

  // node_modules/@forge/bridge/out/modal/index.js
  var require_modal2 = __commonJS({
    "node_modules/@forge/bridge/out/modal/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_modal(), exports);
    }
  });

  // node_modules/@forge/bridge/out/utils/blobParser.js
  var require_blobParser = __commonJS({
    "node_modules/@forge/bridge/out/utils/blobParser.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.blobToBase64 = exports.base64ToBlob = void 0;
      var base64ToBlob = (b64string, mimeType) => {
        if (!b64string) {
          return null;
        }
        const base64Data = b64string.includes(";base64") ? b64string.split(",")[1] : b64string;
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: mimeType });
      };
      exports.base64ToBlob = base64ToBlob;
      var blobToBase64 = (blob) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result);
          };
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      };
      exports.blobToBase64 = blobToBase64;
    }
  });

  // node_modules/@forge/bridge/out/fetch/fetch.js
  var require_fetch = __commonJS({
    "node_modules/@forge/bridge/out/fetch/fetch.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.productFetchApi = void 0;
      var blobParser_1 = require_blobParser();
      var parseFormData = async (form) => {
        const parsed = {};
        for (const [key, value] of form.entries()) {
          if (key === "file") {
            const fileName = value.name;
            const fileType = value.type;
            parsed["file"] = await (0, blobParser_1.blobToBase64)(value);
            parsed["__fileName"] = fileName;
            parsed["__fileType"] = fileType;
          } else {
            parsed[key] = value;
          }
        }
        return JSON.stringify(parsed);
      };
      var parseRequest = async (init) => {
        const isFormData = (init === null || init === void 0 ? void 0 : init.body) instanceof FormData ? true : false;
        const requestBody = isFormData ? await parseFormData(init === null || init === void 0 ? void 0 : init.body) : init === null || init === void 0 ? void 0 : init.body;
        const req = new Request("", { body: requestBody, method: init === null || init === void 0 ? void 0 : init.method, headers: init === null || init === void 0 ? void 0 : init.headers });
        const headers = Object.fromEntries(req.headers.entries());
        const body = req.method !== "GET" ? await req.text() : null;
        return {
          body,
          headers: new Headers(headers),
          isMultipartFormData: isFormData
        };
      };
      var productFetchApi = (callBridge) => {
        const fetch2 = async (product, restPath, init) => {
          const { body: requestBody, headers: requestHeaders, isMultipartFormData } = await parseRequest(init);
          if (!requestHeaders.has("X-Atlassian-Token")) {
            requestHeaders.set("X-Atlassian-Token", "no-check");
          }
          const fetchPayload = {
            product,
            restPath,
            fetchRequestInit: {
              ...init,
              body: requestBody,
              headers: [...requestHeaders.entries()]
            },
            isMultipartFormData
          };
          const { body, headers, statusText, status, isAttachment } = await callBridge("fetchProduct", fetchPayload);
          const responseBody = isAttachment ? (0, blobParser_1.base64ToBlob)(body, headers["content-type"]) : body;
          return new Response(responseBody || null, { headers, status, statusText });
        };
        return {
          requestConfluence: (restPath, fetchOptions) => fetch2("confluence", restPath, fetchOptions),
          requestJira: (restPath, fetchOptions) => fetch2("jira", restPath, fetchOptions),
          requestBitbucket: (restPath, fetchOptions) => fetch2("bitbucket", restPath, fetchOptions)
        };
      };
      exports.productFetchApi = productFetchApi;
    }
  });

  // node_modules/@forge/bridge/out/fetch/index.js
  var require_fetch2 = __commonJS({
    "node_modules/@forge/bridge/out/fetch/index.js"(exports) {
      "use strict";
      var _a;
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.requestBitbucket = exports.requestJira = exports.requestConfluence = void 0;
      var bridge_1 = require_bridge();
      var fetch_1 = require_fetch();
      _a = (0, fetch_1.productFetchApi)((0, bridge_1.getCallBridge)()), exports.requestConfluence = _a.requestConfluence, exports.requestJira = _a.requestJira, exports.requestBitbucket = _a.requestBitbucket;
    }
  });

  // node_modules/@forge/bridge/out/flag/flag.js
  var require_flag = __commonJS({
    "node_modules/@forge/bridge/out/flag/flag.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.showFlag = void 0;
      var bridge_1 = require_bridge();
      var errors_1 = require_errors();
      var callBridge = (0, bridge_1.getCallBridge)();
      var showFlag = (options) => {
        var _a;
        if (!options.id) {
          throw new errors_1.BridgeAPIError('"id" must be defined in flag options');
        }
        const result = callBridge("showFlag", {
          ...options,
          type: (_a = options.type) !== null && _a !== void 0 ? _a : "info"
        });
        return {
          close: async () => {
            await result;
            return callBridge("closeFlag", { id: options.id });
          }
        };
      };
      exports.showFlag = showFlag;
    }
  });

  // node_modules/@forge/bridge/out/flag/index.js
  var require_flag2 = __commonJS({
    "node_modules/@forge/bridge/out/flag/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.showFlag = void 0;
      var flag_1 = require_flag();
      Object.defineProperty(exports, "showFlag", { enumerable: true, get: function() {
        return flag_1.showFlag;
      } });
    }
  });

  // node_modules/@forge/bridge/out/events/events.js
  var require_events = __commonJS({
    "node_modules/@forge/bridge/out/events/events.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.events = void 0;
      var bridge_1 = require_bridge();
      var callBridge = (0, bridge_1.getCallBridge)();
      var emit = (event, payload) => {
        return callBridge("emit", { event, payload });
      };
      var on = (event, callback) => {
        return callBridge("on", { event, callback });
      };
      exports.events = {
        emit,
        on
      };
    }
  });

  // node_modules/@forge/bridge/out/events/index.js
  var require_events2 = __commonJS({
    "node_modules/@forge/bridge/out/events/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      tslib_1.__exportStar(require_events(), exports);
    }
  });

  // node_modules/@forge/bridge/out/i18n/index.js
  var require_i18n = __commonJS({
    "node_modules/@forge/bridge/out/i18n/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createTranslationFunction = exports.getTranslations = exports.resetTranslationsCache = void 0;
      var i18n_1 = require_out();
      var view_1 = require_view2();
      var frontendResourcesAccessor = {
        getI18nInfoConfig: async () => {
          const resp = await fetch(`./${i18n_1.I18N_BUNDLE_FOLDER_NAME}/${i18n_1.I18N_INFO_FILE_NAME}`);
          if (!resp.ok) {
            throw new Error("Failed to get i18n info config: " + resp.statusText);
          }
          const info = await resp.json();
          return info.config;
        },
        getTranslationResource: async (locale) => {
          const resp = await fetch(`./${i18n_1.I18N_BUNDLE_FOLDER_NAME}/${locale}.json`);
          if (!resp.ok) {
            throw new Error(`Failed to get translation resource for locale: ${locale}`);
          }
          return resp.json();
        }
      };
      var translationsGetter = new i18n_1.TranslationsGetter(frontendResourcesAccessor);
      var resetTranslationsCache = () => {
        translationsGetter.reset();
      };
      exports.resetTranslationsCache = resetTranslationsCache;
      var getTranslations = async (locale = null, options = {
        fallback: true
      }) => {
        let targetLocale = locale;
        if (!targetLocale) {
          const context = await view_1.view.getContext();
          targetLocale = context.locale;
        }
        return await translationsGetter.getTranslations(targetLocale, options);
      };
      exports.getTranslations = getTranslations;
      var createTranslationFunction = async (locale = null) => {
        let targetLocale = locale;
        if (!targetLocale) {
          const context = await view_1.view.getContext();
          targetLocale = context.locale;
        }
        const translator = new i18n_1.Translator(targetLocale, translationsGetter);
        await translator.init();
        return (i18nKey, defaultValue) => {
          var _a, _b;
          return (_b = (_a = translator.translate(i18nKey)) !== null && _a !== void 0 ? _a : defaultValue) !== null && _b !== void 0 ? _b : i18nKey;
        };
      };
      exports.createTranslationFunction = createTranslationFunction;
    }
  });

  // node_modules/@forge/bridge/out/index.js
  var require_out2 = __commonJS({
    "node_modules/@forge/bridge/out/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.i18n = exports.NavigationTarget = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var targets_1 = require_targets();
      Object.defineProperty(exports, "NavigationTarget", { enumerable: true, get: function() {
        return targets_1.NavigationTarget;
      } });
      tslib_1.__exportStar(require_invoke2(), exports);
      tslib_1.__exportStar(require_invoke_remote2(), exports);
      tslib_1.__exportStar(require_view2(), exports);
      tslib_1.__exportStar(require_router2(), exports);
      tslib_1.__exportStar(require_modal2(), exports);
      tslib_1.__exportStar(require_fetch2(), exports);
      tslib_1.__exportStar(require_flag2(), exports);
      tslib_1.__exportStar(require_events2(), exports);
      exports.i18n = tslib_1.__importStar(require_i18n());
    }
  });

  // src/shared/telemetry.js
  var G = 9.81;
  var TRAFFIC_GAP_S = 1;
  var SECTORS = 20;
  var ALIASES = {
    t: ["t", "time", "time_s", "timestamp", "sec", "seconds", "session_time"],
    v: ["v", "speed", "speed_kmh", "kmh", "speed_km/h", "velocity", "gps_speed"],
    vms: ["speed_ms", "speed_m/s", "v_ms"],
    vmph: ["speed_mph", "mph"],
    lap: ["lap", "lap_number", "lapnumber", "lap_no", "lap_num"],
    gap: ["gap", "gap_ahead", "gap_ahead_s", "gap_s", "interval", "gap_to_car_ahead"]
  };
  function parseCSV(text) {
    const lines = String(text).split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!lines.length) throw new Error("The file is empty.");
    const first = lines[0];
    const sep = first.includes("	") ? "	" : first.includes(";") ? ";" : first.includes(",") ? "," : /\s+/;
    const decimalComma = sep === ";" || sep === "	";
    const cells = (l) => l.split(sep).map((c) => c.trim().replace(/^"|"$/g, ""));
    const num = (c) => c === void 0 || c === "" ? NaN : +(decimalComma ? String(c).replace(",", ".") : c);
    const head = cells(first);
    let start = 0, idx = { t: 0, v: 1 }, scale = 1;
    if (!head.every((c) => isFinite(num(c)) && c !== "")) {
      start = 1;
      idx = {};
      head.forEach((h, i) => {
        const k = h.toLowerCase().replace(/\s+/g, "_");
        for (const [key, al] of Object.entries(ALIASES)) if (al.includes(k) && !(key in idx)) idx[key] = i;
      });
      if (!("v" in idx) && "vms" in idx) {
        idx.v = idx.vms;
        scale = 3.6;
      }
      if (!("v" in idx) && "vmph" in idx) {
        idx.v = idx.vmph;
        scale = 1.609344;
      }
      if (!("t" in idx) || !("v" in idx)) throw new Error('Could not find time and speed columns. Use a header like "time_s, speed_kmh" (optional: lap, gap_ahead_s).');
    }
    const hasLap = "lap" in idx, hasGap = "gap" in idx, rows = [];
    for (let i = start; i < lines.length; i++) {
      const c = cells(lines[i]);
      const t = num(c[idx.t]), v = num(c[idx.v]) * scale;
      if (!isFinite(t) || !isFinite(v)) continue;
      const r = { t, v };
      if (hasLap) r.lap = num(c[idx.lap]);
      if (hasGap) {
        const g = num(c[idx.gap]);
        r.gap = isFinite(g) ? g : null;
      }
      rows.push(r);
    }
    if (rows.length < 20) throw new Error("Need at least 20 rows of data.");
    return { rows, hasLap, hasGap };
  }
  function splitLaps({ rows, hasLap, hasGap }) {
    const laps = [];
    let cur = null, prev = null;
    for (const r of rows) {
      const restart = prev && r.t < prev.t;
      if (!cur || restart || hasLap && r.lap !== prev.lap) {
        if (cur && !restart) cur.T = r.t - cur.t0;
        cur = { n: hasLap && isFinite(r.lap) ? r.lap : laps.length + 1, t0: r.t, t: [], v: [], gap: hasGap ? [] : null };
        laps.push(cur);
      }
      cur.t.push(round(r.t - cur.t0, 3));
      cur.v.push(round(r.v, 2));
      if (hasGap) cur.gap.push(r.gap == null ? null : round(r.gap, 2));
      prev = r;
    }
    for (const l of laps) {
      if (l.T == null) {
        const n = l.t.length;
        l.T = l.t[n - 1] + (n > 1 ? l.t[n - 1] - l.t[n - 2] : 0);
      }
      l.T = round(l.T, 3);
      delete l.t0;
    }
    return laps.filter((l) => l.t.length >= 20);
  }
  var round = (x, d) => {
    const p = 10 ** d;
    return Math.round(x * p) / p;
  };
  function smooth(a, w) {
    const n = a.length, out = new Array(n);
    for (let i = 0; i < n; i++) {
      let s = 0, c = 0;
      for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++) {
        s += a[j];
        c++;
      }
      out[i] = s / c;
    }
    return out;
  }
  function analyzeLap(lap) {
    const t = lap.t, n = t.length, raw = lap.v.map((x) => x / 3.6);
    const v = smooth(raw, 2), v1 = smooth(raw, 1);
    const acc = v.map((_, i) => {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      return (v[b] - v[a]) / (t[b] - t[a] || 1e-9);
    });
    const g = smooth(acc, 2).map((a) => a / G);
    const s = [0];
    for (let i = 1; i < n; i++) s.push(s[i - 1] + (v[i] + v[i - 1]) / 2 * (t[i] - t[i - 1]));
    const gmin = Math.min(...g), gmax = Math.max(...g);
    const thr = Math.max(0.3, 0.35 * Math.abs(gmin));
    const zones = [];
    let z = null;
    for (let i = 0; i < n; i++) {
      if (g[i] < -thr) {
        if (!z) z = { i0: i, i1: i };
        else z.i1 = i;
      } else if (z && t[i] - t[z.i1] > 0.3) {
        zones.push(z);
        z = null;
      }
    }
    if (z) zones.push(z);
    const corners = zones.filter((z2) => t[z2.i1] - t[z2.i0] >= 0.25).map((z2, k) => {
      let b = z2.i0;
      while (b > 0 && g[b - 1] < -0.25 * thr && t[z2.i0] - t[b - 1] < 1.5) b--;
      let j = z2.i1;
      while (j < n - 1 && !(g[j] < 0 && g[j + 1] >= 0) && t[j] - t[z2.i1] < 4) j++;
      let a = j;
      for (let q = Math.max(z2.i0, j - 5); q <= Math.min(n - 1, j + 5); q++) if (v1[q] < v1[a]) a = q;
      let pk = z2.i0;
      for (let q = z2.i0; q <= z2.i1; q++) if (g[q] < g[pk]) pk = q;
      return { n: k + 1, ib: b, ia: a, brake: s[b], vin: v[b] * 3.6, apex: s[a], vapex: v1[a] * 3.6, bzone: s[z2.i1] - s[b], gpeak: -g[pk] };
    });
    let it = 0;
    v.forEach((x, i) => {
      if (x > v[it]) it = i;
    });
    let traffic = 0;
    if (lap.gap) {
      for (let i = 1; i < n; i++) if (lap.gap[i] != null && lap.gap[i] < TRAFFIC_GAP_S) traffic += s[i] - s[i - 1];
    }
    const dist = s[n - 1];
    return { n: lap.n, t, v, v1, g, s, gap: lap.gap || null, T: lap.T ?? t[n - 1], dist, corners, top: v[it] * 3.6, topAt: s[it], gmin, gmax, traffic: dist ? traffic / dist : 0 };
  }
  function at(an, S, arr) {
    const s = an.s;
    if (S <= 0) return arr[0];
    if (S >= s[s.length - 1]) return arr[arr.length - 1];
    let lo = 0, hi = s.length - 1;
    while (hi - lo > 1) {
      const m = lo + hi >> 1;
      if (s[m] <= S) lo = m;
      else hi = m;
    }
    const f = (S - s[lo]) / (s[hi] - s[lo] || 1);
    return arr[lo] + (arr[hi] - arr[lo]) * f;
  }
  function gapAt(an, S) {
    if (!an.gap) return null;
    const s = an.s;
    let lo = 0, hi = s.length - 1;
    while (hi - lo > 1) {
      const m = lo + hi >> 1;
      if (s[m] <= S) lo = m;
      else hi = m;
    }
    return an.gap[lo];
  }
  function sessionStats(analyses) {
    if (!analyses.length) return { valid: [], best: null };
    const dists = analyses.map((a) => a.dist).sort((a, b) => a - b), dMed = dists[dists.length >> 1];
    const full = analyses.filter((a) => Math.abs(a.dist - dMed) / dMed < 0.05);
    const bestT = Math.min(...full.map((a) => a.T));
    const valid = full.filter((a) => a.T <= bestT * 1.07);
    const times = valid.map((a) => a.T), mean = times.reduce((p, x) => p + x, 0) / (times.length || 1);
    const sd = Math.sqrt(times.reduce((p, x) => p + (x - mean) ** 2, 0) / (times.length || 1));
    const best = valid.find((a) => a.T === bestT) || null;
    return { valid: valid.map((a) => a.n), best: best ? best.n : null, bestT, mean, sd, theoretical: theoreticalBest(valid) };
  }
  function theoreticalBest(analyses, K = SECTORS) {
    if (!analyses.length) return null;
    const sectors = [];
    for (let k = 0; k < K; k++) {
      let best = Infinity, from = null;
      for (const a of analyses) {
        const t0 = at(a, a.dist * k / K, a.t), t1 = k === K - 1 ? a.T : at(a, a.dist * (k + 1) / K, a.t);
        if (t1 - t0 < best) {
          best = t1 - t0;
          from = a.n;
        }
      }
      sectors.push({ k: k + 1, t: best, lap: from });
    }
    return { T: sectors.reduce((p, x) => p + x.t, 0), sectors };
  }
  function compareLaps(A, B2) {
    const L = A.dist, ds = 2, N = Math.floor(L / ds) + 1, kB = B2.dist / L;
    const s = [], tA = [], tB = [], vA = [], vB = [], gapB = [], gapA = [];
    for (let i = 0; i < N; i++) {
      const S = Math.min(i * ds, L);
      s.push(S);
      tA.push(at(A, S, A.t));
      vA.push(at(A, S, A.v) * 3.6);
      gapA.push(gapAt(A, S));
      tB.push(at(B2, S * kB, B2.t));
      vB.push(at(B2, S * kB, B2.v) * 3.6);
      gapB.push(gapAt(B2, S * kB));
    }
    const delta = tB.map((x, i) => x - tA[i]);
    const idx = (S) => Math.max(0, Math.min(N - 1, Math.round(S / ds)));
    const cs = A.corners;
    const corners = cs.map((c, i) => {
      const b0 = i === 0 ? 0 : (cs[i - 1].apex + c.apex) / 2, b1 = i === cs.length - 1 ? L : (c.apex + cs[i + 1].apex) / 2;
      const m = B2.corners.map((x) => ({ x, d: Math.abs(x.apex / kB - c.apex) })).sort((p, q) => p.d - q.d)[0];
      const mb = m && m.d < Math.max(60, 0.02 * L) ? m.x : null;
      const i0 = idx(b0), i1 = idx(b1), ia = idx(c.apex);
      const inTraffic = (arr) => {
        let k = 0, c2 = 0;
        for (let q = i0; q <= i1; q++) {
          c2++;
          if (arr[q] != null && arr[q] < TRAFFIC_GAP_S) k++;
        }
        return c2 ? k / c2 : 0;
      };
      return {
        n: c.n,
        from: b0,
        to: b1,
        loss: delta[i1] - delta[i0],
        lossEntry: delta[ia] - delta[i0],
        lossExit: delta[i1] - delta[ia],
        brakeA: c.brake,
        brakeB: mb ? mb.brake / kB : null,
        brakeDiff: mb ? mb.brake / kB - c.brake : null,
        apexA: c.vapex,
        apexB: mb ? mb.vapex : null,
        apexDiff: mb ? mb.vapex - c.vapex : null,
        gA: c.gpeak,
        gB: mb ? mb.gpeak : null,
        trafficA: inTraffic(gapA),
        trafficB: inTraffic(gapB)
      };
    });
    for (const c of corners) c.causes = causes(c);
    const findings = corners.filter((c) => c.loss > 0.04).sort((p, q) => q.loss - p.loss).slice(0, 4);
    const gains = corners.filter((c) => c.loss < -0.04).sort((p, q) => p.loss - q.loss).slice(0, 3);
    return { L, ds, s, vA, vB, delta, gapB, gapA, corners, findings, gains, total: B2.T - A.T };
  }
  function causes(c) {
    const out = [], r = Math.round;
    if (c.brakeDiff != null && c.brakeDiff < -6) out.push(`brakes ${r(-c.brakeDiff)} m earlier`);
    if (c.brakeDiff != null && c.brakeDiff > 6 && c.loss > 0) out.push(`brakes ${r(c.brakeDiff)} m later but does not carry the speed`);
    if (c.apexDiff != null && c.apexDiff < -2) out.push(`${r(-c.apexDiff)} km/h slower at the apex (${r(c.apexB)} vs ${r(c.apexA)})`);
    if (c.gB != null && c.gA - c.gB > 0.25 && c.brakeDiff != null && c.brakeDiff < -6) out.push(`peak braking ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g \u2014 not using the full grip on entry`);
    if (c.loss > 0 && c.lossExit > 0.03 && c.lossExit > c.lossEntry) out.push("most of the loss is on the exit \u2014 later or more cautious on the throttle");
    if (c.trafficB > 0.3) out.push(`within ${TRAFFIC_GAP_S} s of a car ahead for ${r(c.trafficB * 100)}% of this corner \u2014 dirty air may explain part of the loss`);
    return out;
  }
  function contextNotes(a = {}, b = {}) {
    const ca = a.conditions || {}, cb = b.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {}, out = [];
    const cmp = (x, y, lim, label, unit) => {
      if (x == null || y == null || Math.abs(x - y) < lim) return;
      out.push(`${label} was ${Math.abs(y - x).toFixed(0)} ${unit} ${y < x ? "lower" : "higher"} for B (${(+y).toFixed(0)} vs ${(+x).toFixed(0)} ${unit})`);
    };
    cmp(wa.temp, wb.temp, 4, "Air temperature", "\xB0C");
    cmp(ca.trackTemp, cb.trackTemp, 5, "Track temperature", "\xB0C");
    cmp(wa.wind, wb.wind, 12, "Wind", "km/h");
    if (ca.surface && cb.surface && ca.surface !== cb.surface) out.push(`Surface differs: ${ca.surface} for A, ${cb.surface} for B`);
    if ((wa.precip || 0) > 0.1 || (wb.precip || 0) > 0.1) out.push(`Rain recorded: ${(wa.precip || 0).toFixed(1)} mm/h for A, ${(wb.precip || 0).toFixed(1)} mm/h for B`);
    if (ca.tyre && cb.tyre && ca.tyre !== cb.tyre) out.push(`Different tyres: "${ca.tyre}" vs "${cb.tyre}"`);
    if (ca.setup && cb.setup && ca.setup !== cb.setup) out.push(`Different setup: "${ca.setup}" vs "${cb.setup}"`);
    return out;
  }
  function weatherUrl(lat, lon, isoDateTime) {
    const day = String(isoDateTime).slice(0, 10);
    const ageDays = (Date.now() - new Date(day).getTime()) / 864e5;
    const host = ageDays > 80 ? "https://archive-api.open-meteo.com/v1/archive" : "https://api.open-meteo.com/v1/forecast";
    return `${host}?latitude=${(+lat).toFixed(4)}&longitude=${(+lon).toFixed(4)}&start_date=${day}&end_date=${day}&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,cloud_cover&timezone=auto`;
  }
  function pickWeather(json, isoDateTime) {
    const h = json && json.hourly;
    if (!h || !h.time || !h.time.length) throw new Error("No weather data for that date and place.");
    const want = String(isoDateTime).slice(0, 13);
    let i = h.time.findIndex((x) => x.slice(0, 13) === want);
    if (i < 0) i = 12;
    const val = (k) => h[k] && h[k][i] != null ? h[k][i] : null;
    return { temp: val("temperature_2m"), humidity: val("relative_humidity_2m"), precip: val("precipitation"), wind: val("wind_speed_10m"), cloud: val("cloud_cover"), time: h.time[i], source: "Open-Meteo" };
  }
  var geocodeUrl = (q) => `https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&format=json&name=${encodeURIComponent(q)}`;
  var fmtLap = (T) => T == null || !isFinite(T) ? "\u2014" : `${Math.floor(T / 60)}:${(T % 60).toFixed(3).padStart(6, "0")}`;
  var fmtDelta = (d) => (d >= 0 ? "+" : "\u2212") + Math.abs(d).toFixed(3);
  var TRACK = {
    name: "Demo Circuit",
    L: 3600,
    lat: 52.07,
    lon: -1.02,
    corners: [[420, 88], [900, 145], [1230, 98], [1760, 72], [2200, 165], [2640, 110], [3080, 82], [3400, 140]]
  };
  function simLap(prof, rnd, opts = {}) {
    const { L, corners } = TRACK, n = L, vmax = 68 * (prof.vmax || 1);
    const nextC = new Int16Array(2 * n), prevC = new Int16Array(2 * n), sinceApex = new Float64Array(2 * n);
    const cap = new Float64Array(2 * n).fill(vmax);
    corners.forEach(([d, v2], i) => {
      let f = 1 + (prof.apex?.[i] || 0) + rnd() * 0.012;
      if (opts.traffic && d >= opts.traffic[0] && d <= opts.traffic[1]) f -= 0.04;
      if (opts.cold) f *= opts.cold;
      cap[d] = cap[d + n] = v2 / 3.6 * f;
    });
    for (let s = 0; s < 2 * n; s++) {
      const p = s % n;
      let k = corners.findIndex(([d]) => d >= p);
      if (k < 0) k = 0;
      nextC[s] = k;
      let j = -1;
      corners.forEach(([d], i) => {
        if (d <= p) j = i;
      });
      prevC[s] = j < 0 ? corners.length - 1 : j;
      sinceApex[s] = j < 0 ? p + n - corners[corners.length - 1][0] : p - corners[j][0];
    }
    const acc = (v2, s) => Math.max(0.4, 8.5 * (1 - (v2 / vmax) ** 2)) * (sinceApex[s] < 160 ? prof.exit?.[prevC[s]] || 1 : 1);
    const brk = (v2, s) => (12.5 + 16e-4 * v2 * v2) * (prof.brake?.[nextC[s]] || 1);
    const v = new Float64Array(2 * n);
    v[0] = opts.v0 || 40;
    for (let i = 0; i < 2 * n - 1; i++) v[i + 1] = Math.min(cap[i + 1], Math.sqrt(v[i] * v[i] + 2 * acc(v[i], i)));
    for (let i = 2 * n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * brk(v[i + 1], i + 1)));
    return opts.outLap ? Array.from(v.slice(0, n)).map((x) => x * 0.93) : Array.from(v.slice(n, 2 * n));
  }
  function lapRows(vs, rnd, lapNo, t0, gapFn) {
    const n = vs.length, t = [0];
    for (let i = 1; i < n; i++) t.push(t[i - 1] + 2 / (vs[i] + vs[i - 1]));
    const T = t[n - 1] + 2 / (vs[n - 1] + vs[0]), rows = [];
    for (let k = 0, j = 0; k * 0.1 < T; k++) {
      const tt = k * 0.1;
      while (j < n - 2 && t[j + 1] < tt) j++;
      const f = Math.min(1, Math.max(0, (tt - t[j]) / (t[j + 1] - t[j]))), vv = vs[j] + (vs[j + 1] - vs[j]) * f;
      const r = { t: round(t0 + tt, 2), v: round(vv * 3.6 + rnd() * 1, 1), lap: lapNo };
      if (gapFn) r.gap = round(gapFn(j, rnd), 2);
      rows.push(r);
    }
    return { rows, T };
  }
  function rng(seed) {
    let s = seed;
    return () => (s = s * 16807 % 2147483647) / 2147483647 - 0.5;
  }
  function buildSession(meta, prof, laps, seed, gapPlan) {
    const rnd = rng(seed);
    let t0 = 0, rows = [];
    laps.forEach((o, i) => {
      const vs = simLap(prof, rnd, o);
      const gapFn = gapPlan ? (s, r) => o.traffic && s >= o.traffic[0] && s <= o.traffic[1] ? 0.65 + r() * 0.4 : 3 + Math.abs(r()) * 4 + s / 900 : null;
      const out = lapRows(vs, rnd, i + 1, t0, gapFn);
      rows = rows.concat(out.rows);
      t0 += out.T;
    });
    return { meta, laps: splitLaps({ rows, hasLap: true, hasGap: !!gapPlan }) };
  }
  function demoSessions() {
    const base = { track: TRACK.name, lat: TRACK.lat, lon: TRACK.lon, demo: true };
    return [
      buildSession(
        {
          ...base,
          id: "demo-fp1-a",
          name: "FP1 \xB7 Driver A",
          driver: "Driver A",
          date: "2026-11-14T10:30",
          conditions: { weather: { temp: 21, humidity: 55, precip: 0, wind: 9, cloud: 20, source: "sample" }, trackTemp: 33, surface: "dry", tyre: "Soft (new)", setup: "Baseline" },
          notes: "Reference run. Car balanced, slight understeer in T6.",
          issue: ""
        },
        {},
        [{ outLap: true, v0: 15 }, {}, {}, {}],
        11
      ),
      buildSession(
        {
          ...base,
          id: "demo-fp1-b",
          name: "FP1 \xB7 Driver B",
          driver: "Driver B",
          date: "2026-11-14T10:30",
          conditions: { weather: { temp: 22, humidity: 53, precip: 0, wind: 10, cloud: 20, source: "sample" }, trackTemp: 34, surface: "dry", tyre: "Soft (new)", setup: "Baseline" },
          notes: "Rear felt nervous on entry to T4. Stuck behind car #12 on lap 3.",
          issue: ""
        },
        { brake: { 3: 0.78, 6: 0.86 }, apex: { 1: -0.05 }, exit: { 5: 0.82 } },
        [{ outLap: true, v0: 15 }, {}, { traffic: [1500, 2800] }, {}],
        23,
        true
      ),
      buildSession(
        {
          ...base,
          id: "demo-fp2-b",
          name: "FP2 \xB7 Driver B \u2014 rear wing +1",
          driver: "Driver B",
          date: "2026-11-14T15:00",
          conditions: { weather: { temp: 14, humidity: 71, precip: 0, wind: 24, cloud: 90, source: "sample" }, trackTemp: 21, surface: "dry", tyre: "Soft (used, 6 laps)", setup: "Rear wing +1, brake bias 58% \u2192 56%" },
          notes: "Entry to T4 much more stable after the change. Track cold, tyres slow to warm up.",
          issue: "RACE-12"
        },
        { brake: { 3: 0.95, 6: 0.9 }, apex: { 1: -0.04 }, exit: { 5: 0.9 }, vmax: 0.99 },
        [{ outLap: true, v0: 15, cold: 0.97 }, { cold: 0.985 }, {}, {}],
        37,
        true
      )
    ];
  }

  // src/frontend/api.js
  var B = null;
  var bridge = async () => B || (B = await Promise.resolve().then(() => __toESM(require_out2())));
  var invoke = async (k, p) => (await bridge()).invoke(k, p);
  var requestJira = async (u, o) => (await bridge()).requestJira(u, o);
  var inForge = typeof window !== "undefined" && !!window.__bridge;
  var LS = "race-debrief:v1";
  var load = () => {
    try {
      return JSON.parse(localStorage.getItem(LS)) || { meta: {}, laps: {} };
    } catch {
      return { meta: {}, laps: {} };
    }
  };
  var save = (db) => {
    try {
      localStorage.setItem(LS, JSON.stringify(db));
    } catch (e) {
      throw new Error("Browser storage is full \u2014 delete a session first.");
    }
  };
  var uid = () => "s-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  var lapIndex = (laps) => laps.map((l) => ({ n: l.n, T: l.T }));
  var local = {
    async listSessions() {
      return Object.values(load().meta).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    },
    async getSession(id) {
      const db = load();
      return db.meta[id] ? { meta: db.meta[id], laps: db.laps[id] || [] } : null;
    },
    async saveSession({ meta, laps }) {
      const db = load(), id = meta.id || uid();
      db.meta[id] = { ...meta, id, laps: lapIndex(laps), gap: laps.some((l) => l.gap), created: meta.created || (/* @__PURE__ */ new Date()).toISOString() };
      db.laps[id] = laps;
      save(db);
      return db.meta[id];
    },
    async updateMeta(id, patch) {
      const db = load();
      if (!db.meta[id]) throw new Error("Session not found");
      db.meta[id] = { ...db.meta[id], ...patch, id };
      save(db);
      return db.meta[id];
    },
    async deleteSession(id) {
      const db = load();
      delete db.meta[id];
      delete db.laps[id];
      save(db);
      return true;
    },
    async loadDemo() {
      for (const s of demoSessions()) await local.saveSession(s);
      return true;
    },
    async weather({ lat, lon, date }) {
      const r = await fetch(weatherUrl(lat, lon, date));
      if (!r.ok) throw new Error("Weather service error " + r.status);
      return pickWeather(await r.json(), date);
    },
    async geocode({ q }) {
      const r = await fetch(geocodeUrl(q));
      const j = await r.json();
      return (j.results || []).map((p) => ({ name: p.name, region: [p.admin1, p.country].filter(Boolean).join(", "), lat: p.latitude, lon: p.longitude }));
    }
  };
  var forge = {
    listSessions: () => invoke("listSessions"),
    getSession: (id) => invoke("getSession", { id }),
    saveSession: (s) => invoke("saveSession", s),
    updateMeta: (id, patch) => invoke("updateMeta", { id, patch }),
    deleteSession: (id) => invoke("deleteSession", { id }),
    loadDemo: () => invoke("loadDemo"),
    weather: (p) => invoke("weather", p),
    geocode: (p) => invoke("geocode", p)
  };
  var api = inForge ? forge : local;
  async function jiraProjects() {
    if (!inForge) return [{ key: "RACE", name: "Race Engineering (preview)" }];
    const r = await requestJira("/rest/api/3/project/search?maxResults=50&orderBy=name");
    if (!r.ok) throw new Error("Could not load Jira projects (" + r.status + ")");
    return ((await r.json()).values || []).map((p) => ({ key: p.key, name: p.name }));
  }
  var adf = (lines) => ({
    type: "doc",
    version: 1,
    content: lines.map((l) => l.startsWith("- ") ? { type: "bulletList", content: [{ type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: l.slice(2) }] }] }] } : l ? { type: "paragraph", content: [{ type: "text", text: l }] } : { type: "paragraph", content: [] })
  });
  async function createJiraIssue({ projectKey, summary, lines }) {
    if (!inForge) return { key: projectKey + "-?", preview: true };
    const tr = await requestJira(`/rest/api/3/issue/createmeta/${encodeURIComponent(projectKey)}/issuetypes`);
    const tj = tr.ok ? await tr.json() : {};
    const types = (tj.issueTypes || tj.values || []).filter((t) => !t.subtask);
    const type = types.find((t) => /^task$/i.test(t.name)) || types[0];
    if (!type) throw new Error("No issue type available in " + projectKey);
    const r = await requestJira("/rest/api/3/issue", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ fields: { project: { key: projectKey }, summary, issuetype: { id: type.id }, labels: ["race-debrief"], description: adf(lines) } })
    });
    const j = await r.json();
    if (!r.ok) throw new Error((j.errorMessages || []).concat(Object.values(j.errors || {})).join(" ") || "Jira error " + r.status);
    return { key: j.key };
  }
  async function pageLink() {
    if (!inForge) return "";
    try {
      const c = await (await bridge()).view.getContext();
      const id = c.extension?.content?.id;
      return id && c.siteUrl ? `${c.siteUrl}/wiki/pages/viewpage.action?pageId=${id}` : "";
    } catch {
      return "";
    }
  }
  async function openIssue(key) {
    if (inForge) (await bridge()).router.open("/browse/" + key);
  }

  // src/frontend/main.js
  var st = { sessions: [], cache: {}, ref: null, cmp: null, view: null, hover: null, busy: false };
  var $ = (s) => document.querySelector(s);
  var esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var r0 = (x) => x == null || !isFinite(x) ? "\u2014" : String(Math.round(x));
  var localNow = () => {
    const d = /* @__PURE__ */ new Date();
    return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  };
  var fmtDate = (d) => d ? new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "\u2014";
  function toast(msg, bad) {
    const t = $("#toast");
    t.textContent = msg;
    t.className = "show" + (bad ? " bad" : "");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.className = "", 3800);
  }
  async function guard(fn) {
    try {
      return await fn();
    } catch (e) {
      console.error(e);
      toast(e.message || String(e), true);
    }
  }
  async function session(id) {
    if (!st.cache[id]) {
      const s = await api.getSession(id);
      if (!s) return null;
      const an = s.laps.map(analyzeLap);
      st.cache[id] = { meta: s.meta, laps: s.laps, an, stats: sessionStats(an) };
    }
    return st.cache[id];
  }
  var lapOf = (s, n) => s.an.find((a) => a.n === n) || s.an[0];
  async function refresh() {
    st.sessions = await api.listSessions();
    const ids = st.sessions.map((m) => m.id);
    for (const k of Object.keys(st.cache)) if (!ids.includes(k)) delete st.cache[k];
    if (!st.sessions.length) {
      st.ref = st.cmp = null;
      return render();
    }
    const pick = async (cur, fallbackIdx) => {
      const id = cur && ids.includes(cur.id) ? cur.id : ids[Math.min(fallbackIdx, ids.length - 1)];
      const s = await session(id);
      const n = cur && cur.id === id && s.an.some((a) => a.n === cur.lap) ? cur.lap : s.stats.best ?? s.an[0].n;
      return { id, lap: n };
    };
    const byDateAsc = [...st.sessions].sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    const order = byDateAsc.map((m) => m.id);
    st.ref = await pick(st.ref, ids.indexOf(order[0]));
    st.cmp = await pick(st.cmp, ids.indexOf(order[1] ?? order[0]));
    render();
  }
  function shell() {
    document.body.innerHTML = `
  <header class="bar">
    <div class="brand"><span class="logo" aria-hidden="true"><i></i><i></i><i></i></span><div><b>Race Debrief</b><small>Lap telemetry \u2192 team decisions</small></div></div>
    <div class="acts"><button class="pri" data-act="import">Import CSV</button><button data-act="demo">Load demo sessions</button></div>
  </header>
  ${inForge ? "" : '<p class="note">Standalone preview. Data stays in this browser. Inside Confluence the same app stores sessions for the whole team, creates real Jira issues and answers questions through a Rovo agent.</p>'}
  <main>
    <section id="sessions"></section>
    <section id="compare"></section>
    <section id="results"></section>
  </main>
  <dialog id="dlg"></dialog><div id="toast" role="status"></div>`;
    document.body.addEventListener("click", onClick);
    document.body.addEventListener("change", onChange);
  }
  function render() {
    renderSessions();
    renderCompare();
    renderResults();
  }
  function chips(m) {
    const c = m.conditions || {}, w = c.weather || {}, out = [];
    if (w.temp != null) out.push(`Air ${r0(w.temp)} \xB0C`);
    if (c.trackTemp != null && c.trackTemp !== "") out.push(`Track ${r0(c.trackTemp)} \xB0C`);
    if (c.surface) out.push(c.surface[0].toUpperCase() + c.surface.slice(1));
    if ((w.precip || 0) > 0.1) out.push(`Rain ${(+w.precip).toFixed(1)} mm/h`);
    if (c.tyre) out.push(c.tyre);
    if (m.gap) out.push("Gap-ahead data");
    return out.map((x) => `<span class="chip">${esc(x)}</span>`).join("") + (m.issue ? `<span class="chip iss">${esc(m.issue)}</span>` : "");
  }
  function renderSessions() {
    const el = $("#sessions");
    if (!st.sessions.length) {
      el.innerHTML = `<div class="empty"><h2>No sessions yet</h2><p>Import a CSV export from your data logger or sim (columns: <code>time_s, speed_kmh</code>, optional <code>lap</code> and <code>gap_ahead_s</code>), or load three demo sessions to see a full debrief.</p>
      <div class="acts"><button class="pri" data-act="demo">Load demo sessions</button><button data-act="import">Import CSV</button></div></div>`;
      return;
    }
    el.innerHTML = `<div class="card"><div class="chead"><h3>Session library</h3><span class="muted">${st.sessions.length} session${st.sessions.length === 1 ? "" : "s"}</span></div>
    <div class="scroll"><table class="lib"><thead><tr><th>Session</th><th>Track \xB7 date</th><th>Conditions</th><th class="num">Laps</th><th class="num">Best</th><th></th></tr></thead><tbody>
    ${st.sessions.map((m) => {
      const s = st.cache[m.id], best = s ? s.stats.bestT : Math.min(...(m.laps || []).map((l) => l.T));
      const role = st.ref?.id === m.id ? '<span class="role a">A</span>' : "", role2 = st.cmp?.id === m.id ? '<span class="role b">B</span>' : "";
      return `<tr><td>${role}${role2}<b>${esc(m.name)}</b><small>${esc(m.driver || "")}${m.demo ? " \xB7 demo data" : ""}</small></td>
        <td>${esc(m.track || "\u2014")}<small>${fmtDate(m.date)}</small></td><td><div class="chips">${chips(m)}</div></td>
        <td class="num">${(m.laps || []).length}</td><td class="num mono">${fmtLap(best)}</td>
        <td class="r nowrap"><button data-act="edit" data-id="${m.id}">Edit</button> <button class="ghost" data-act="del" data-id="${m.id}" aria-label="Delete ${esc(m.name)}">Delete</button></td></tr>`;
    }).join("")}</tbody></table></div></div>`;
  }
  function lapOptions(s, cur) {
    return s.an.map((a) => {
      const valid = s.stats.valid.includes(a.n), best = s.stats.best === a.n;
      return `<option value="${a.n}" ${a.n === cur ? "selected" : ""}>Lap ${a.n} \u2014 ${fmtLap(a.T)}${best ? " \xB7 best" : ""}${valid ? "" : " \xB7 out/in lap"}${a.traffic > 0.05 ? " \xB7 traffic" : ""}</option>`;
    }).join("");
  }
  function renderCompare() {
    const el = $("#compare");
    if (!st.ref) {
      el.innerHTML = "";
      return;
    }
    const A = st.cache[st.ref.id], B2 = st.cache[st.cmp.id];
    const sel = (role, cur) => `<select data-pick="${role}-id" aria-label="${role === "ref" ? "Reference" : "Compared"} session">${st.sessions.map((m) => `<option value="${m.id}" ${m.id === cur ? "selected" : ""}>${esc(m.name)}</option>`).join("")}</select>`;
    el.innerHTML = `<div class="cmpbar">
    <div class="pick a"><span class="tag">A \xB7 reference</span>${sel("ref", st.ref.id)}<select data-pick="ref-lap" aria-label="Reference lap">${lapOptions(A, st.ref.lap)}</select></div>
    <button class="swap" data-act="swap" aria-label="Swap A and B" title="Swap A and B">\u21C4</button>
    <div class="pick b"><span class="tag">B \xB7 compare</span>${sel("cmp", st.cmp.id)}<select data-pick="cmp-lap" aria-label="Compared lap">${lapOptions(B2, st.cmp.lap)}</select></div>
  </div>`;
  }
  var CMP = null;
  function renderResults() {
    const el = $("#results");
    if (!st.ref) {
      el.innerHTML = "";
      CMP = null;
      return;
    }
    const SA = st.cache[st.ref.id], SB = st.cache[st.cmp.id], A = lapOf(SA, st.ref.lap), B2 = lapOf(SB, st.cmp.lap);
    const c = compareLaps(A, B2);
    CMP = { c, SA, SB, A, B: B2 };
    if (!st.view || st.view.L !== c.L) st.view = { L: c.L, x0: 0, x1: c.L };
    const ctx = contextNotes(SA.meta, SB.meta);
    if (B2.traffic > 0.05) ctx.push(`B spent ${r0(B2.traffic * 100)}% of this lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    if (A.traffic > 0.05) ctx.push(`A spent ${r0(A.traffic * 100)}% of this lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    const sb = SB.stats, same = SA.meta.track && SA.meta.track === SB.meta.track;
    const findings = c.findings.map((f) => `<li class="find"><div class="fh"><b>T${f.n}</b><span class="loss mono">${fmtDelta(f.loss)} s</span>
      <button data-act="jira" data-c="${f.n}">Create Jira task</button></div>
      <ul>${(f.causes.length ? f.causes : ["time is lost evenly through the corner \u2014 compare lines on video"]).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("");
    el.innerHTML = `
  <div class="kpis">
    <div class="kpi a"><span>Lap A</span><b class="mono">${fmtLap(A.T)}</b><small>${esc(SA.meta.name)}, lap ${A.n}</small></div>
    <div class="kpi b"><span>Lap B</span><b class="mono">${fmtLap(B2.T)}</b><small>${esc(SB.meta.name)}, lap ${B2.n}</small></div>
    <div class="kpi"><span>Gap B \u2212 A</span><b class="mono ${c.total > 0 ? "loss" : "gain"}">${fmtDelta(c.total)} s</b><small>${c.total > 0 ? "B is slower" : "B is faster"}</small></div>
    <div class="kpi"><span>Theoretical best \xB7 B</span><b class="mono">${fmtLap(sb.theoretical?.T)}</b><small>best of 20 mini-sectors, ${sb.valid.length} laps</small></div>
    <div class="kpi"><span>Consistency \xB7 B</span><b class="mono">\xB1${(sb.sd || 0).toFixed(3)} s</b><small>spread of valid lap times</small></div>
  </div>
  ${same ? "" : '<p class="warn">These sessions are on different tracks \u2014 the comparison is only meaningful on the same circuit.</p>'}
  <div class="card chartcard">
    <div class="chead"><h3>Speed and time delta along the lap</h3><div class="legend"><span class="la">A speed</span><span class="lb">B speed</span><span class="lt">B in traffic (&lt; ${TRAFFIC_GAP_S} s)</span><span class="ld">\u0394 time: above 0 = B losing</span></div></div>
    <div class="cvwrap"><canvas id="cv" aria-label="Speed of both laps and the time delta along the lap"></canvas><div id="readout" hidden></div></div>
    <div class="strip" id="strip" aria-label="Mini-sectors: who is faster"></div>
    <p class="hint">Mini-sectors: blue = A faster, amber = B faster. Ctrl + wheel to zoom, drag to pan, double-click to reset.</p>
  </div>
  <div class="grid2">
    <div class="card"><h3>Debrief</h3>
      ${c.findings.length ? `<p class="lead">Where B loses time, largest first:</p><ol class="finds">${findings}</ol>` : '<p class="lead">B loses no more than 0.04 s in any corner.</p>'}
      ${c.gains.length ? `<p class="lead">Where B is faster:</p><ul class="gains">${c.gains.map((g) => `<li><b>T${g.n}</b> <span class="gain mono">${fmtDelta(g.loss)} s</span>${gainWhy(g)}</li>`).join("")}</ul>` : ""}
      ${ctx.length ? `<div class="ctx"><p class="lead">Context that may explain part of the difference</p><ul>${ctx.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="muted small">Correlation, not proof: the app records conditions next to the data so the team can judge, it does not model their effect.</p></div>` : ""}
    </div>
    <div class="card"><h3>Conditions and notes</h3>${condTable(SA.meta, SB.meta, A, B2)}</div>
  </div>
  <div class="card"><h3>Corner by corner</h3><div class="scroll"><table class="corners"><thead><tr><th>Corner</th><th class="num">Brake A, m</th><th class="num">Brake B, m</th><th class="num">Apex A, km/h</th><th class="num">Apex B, km/h</th><th class="num">Peak g A / B</th><th class="num">Time B \u2212 A</th></tr></thead><tbody>
    ${c.corners.map((x) => `<tr><td><b>T${x.n}</b></td><td class="num">${r0(x.brakeA)}</td><td class="num">${r0(x.brakeB)}</td><td class="num">${r0(x.apexA)}</td><td class="num">${r0(x.apexB)}</td><td class="num">${x.gA.toFixed(1)} / ${x.gB == null ? "\u2014" : x.gB.toFixed(1)}</td><td class="num mono ${x.loss > 0.04 ? "loss" : x.loss < -0.04 ? "gain" : ""}">${fmtDelta(x.loss)}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="muted small">Brake point: onset of braking, read from a(t) = dv/dt. Apex: v\u2032 = 0 with v\u2033 &gt; 0, the slowest point. Corner times come from \u0394(s) = \u222B(1/v<sub>B</sub> \u2212 1/v<sub>A</sub>) ds over each corner's stretch of track, so they add up to the lap gap.</p></div>`;
    strip();
    setupChart();
  }
  function gainWhy(g) {
    const w = [];
    if (g.brakeDiff != null && g.brakeDiff > 6) w.push(`brakes ${r0(g.brakeDiff)} m later`);
    if (g.apexDiff != null && g.apexDiff > 2) w.push(`${r0(g.apexDiff)} km/h faster at the apex`);
    if (g.lossExit < -0.03 && g.lossExit < g.lossEntry) w.push("better exit");
    return w.length ? " \xB7 " + w.join(", ") : "";
  }
  function condTable(ma, mb, A, B2) {
    const ca = ma.conditions || {}, cb = mb.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {};
    const row = (k, a, b) => `<tr><th>${k}</th><td>${a ?? "\u2014"}</td><td>${b ?? "\u2014"}</td></tr>`;
    const deg = (x) => x == null || x === "" ? null : `${r0(x)} \xB0C`;
    const src = (w) => w.source && w.source !== "manual" ? `<small>${esc(w.source)}</small>` : "";
    return `<div class="scroll"><table class="cond"><thead><tr><th></th><th class="ha">A</th><th class="hb">B</th></tr></thead><tbody>
    ${row("Air", deg(wa.temp) && deg(wa.temp) + src(wa), deg(wb.temp) && deg(wb.temp) + src(wb))}
    ${row("Track", deg(ca.trackTemp), deg(cb.trackTemp))}
    ${row("Surface", esc(ca.surface), esc(cb.surface))}
    ${row("Wind", wa.wind != null ? r0(wa.wind) + " km/h" : null, wb.wind != null ? r0(wb.wind) + " km/h" : null)}
    ${row("Rain", wa.precip != null ? (+wa.precip).toFixed(1) + " mm/h" : null, wb.precip != null ? (+wb.precip).toFixed(1) + " mm/h" : null)}
    ${row("Tyres", esc(ca.tyre), esc(cb.tyre))}
    ${row("Setup", esc(ca.setup), esc(cb.setup))}
    ${row("In traffic", A.gap ? r0(A.traffic * 100) + "% of lap" : "no gap data", B2.gap ? r0(B2.traffic * 100) + "% of lap" : "no gap data")}
    ${row("Linked issue", ma.issue ? `<span class="chip iss">${esc(ma.issue)}</span>` : null, mb.issue ? `<span class="chip iss">${esc(mb.issue)}</span>` : null)}
    ${row("Notes", esc(ma.notes), esc(mb.notes))}
  </tbody></table></div><button class="link" data-act="edit" data-id="${mb.id}">Edit B's conditions and notes</button>`;
  }
  function strip() {
    const { c } = CMP, K = 20, el = $("#strip"), di = (s) => c.delta[Math.min(c.delta.length - 1, Math.round(s / c.ds))];
    const cells = [];
    let mx = 0;
    for (let k = 0; k < K; k++) {
      const d = di(c.L * (k + 1) / K) - di(c.L * k / K);
      cells.push(d);
      mx = Math.max(mx, Math.abs(d));
    }
    el.innerHTML = cells.map((d, k) => `<i class="${Math.abs(d) < 0.01 ? "fe" : d > 0 ? "fa" : "fb"}" style="--k:${(0.25 + 0.75 * Math.abs(d) / (mx || 1)).toFixed(2)}" title="Mini-sector ${k + 1}: ${d > 0 ? "A" : "B"} faster by ${Math.abs(d).toFixed(3)} s"></i>`).join("");
  }
  var cv;
  var cx;
  var W = 0;
  var H = 0;
  var dpr = 1;
  var ro;
  var drag = null;
  var css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  function setupChart() {
    cv = $("#cv");
    cx = cv.getContext("2d");
    ro?.disconnect();
    ro = new ResizeObserver(sizeChart);
    ro.observe(cv.parentElement);
    cv.onmousemove = (e) => {
      const r = cv.getBoundingClientRect();
      if (drag) {
        const dx = (e.clientX - drag.x) / W * (drag.x1 - drag.x0);
        setView(drag.x0 - dx, drag.x1 - dx);
        return;
      }
      st.hover = e.clientX - r.left;
      drawChart();
    };
    cv.onmouseleave = () => {
      st.hover = null;
      drag = null;
      drawChart();
    };
    cv.onmousedown = (e) => {
      drag = { x: e.clientX, x0: st.view.x0, x1: st.view.x1 };
    };
    window.onmouseup = () => {
      drag = null;
    };
    cv.ondblclick = () => setView(0, st.view.L);
    cv.onwheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = cv.getBoundingClientRect(), f = (e.clientX - r.left) / W, span = st.view.x1 - st.view.x0, ns = Math.min(st.view.L, Math.max(150, span * (e.deltaY > 0 ? 1.25 : 0.8))), c0 = st.view.x0 + f * span;
      setView(c0 - f * ns, c0 - f * ns + ns);
    };
    cv.ontouchstart = (e) => {
      const t = e.touches[0];
      st.hover = t.clientX - cv.getBoundingClientRect().left;
      drawChart();
    };
    cv.ontouchmove = cv.ontouchstart;
    sizeChart();
  }
  function setView(a, b) {
    const L = st.view.L, w = b - a;
    a = Math.max(0, Math.min(L - w, a));
    st.view.x0 = a;
    st.view.x1 = a + w;
    drawChart();
  }
  function sizeChart() {
    const r = cv.parentElement.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;
    W = r.width;
    H = Math.max(300, Math.min(440, W * 0.5));
    cv.style.height = H + "px";
    cv.width = W * dpr;
    cv.height = H * dpr;
    drawChart();
  }
  function drawChart() {
    if (!CMP || !cx) return;
    const { c, SA } = CMP, { x0, x1 } = st.view, col = { a: css("--a"), b: css("--b"), fg: css("--fg"), mut: css("--mut"), line: css("--line"), traffic: css("--traffic"), loss: css("--b"), gain: css("--a") };
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    const padL = 44, padR = 10, top = 22, h1 = Math.round((H - top) * 0.62) - 18, gapH = 26, h2 = H - top - h1 - gapH - 22;
    const X = (s) => padL + (s - x0) / (x1 - x0) * (W - padL - padR);
    const i0 = Math.max(0, Math.floor(x0 / c.ds)), i1 = Math.min(c.s.length - 1, Math.ceil(x1 / c.ds));
    let vmin = Infinity, vmax = -Infinity, dmax = 0.05;
    for (let i = i0; i <= i1; i++) {
      vmin = Math.min(vmin, c.vA[i], c.vB[i]);
      vmax = Math.max(vmax, c.vA[i], c.vB[i]);
    }
    const d0 = c.delta[i0];
    for (let i = i0; i <= i1; i++) dmax = Math.max(dmax, Math.abs(c.delta[i] - (x0 > 0 ? d0 : 0)));
    vmin = Math.max(0, Math.floor((vmin - 10) / 20) * 20);
    vmax = Math.ceil((vmax + 10) / 20) * 20;
    const Y1 = (v) => top + h1 - (v - vmin) / (vmax - vmin) * h1;
    const base = x0 > 0 ? d0 : 0, y2c = top + h1 + gapH + h2 / 2, Y2 = (d) => y2c - (d - base) / dmax * (h2 / 2);
    cx.font = `500 11px ${css("--lab")}`;
    cx.lineWidth = 1;
    cx.fillStyle = col.traffic;
    for (let i = i0; i <= i1; i++) if (c.gapB[i] != null && c.gapB[i] < TRAFFIC_GAP_S) cx.fillRect(X(c.s[i]) - 0.5, top, Math.max(1, X(c.s[i] + c.ds) - X(c.s[i])) + 0.5, h1);
    cx.strokeStyle = col.line;
    cx.fillStyle = col.mut;
    for (let v = vmin; v <= vmax; v += vmax - vmin > 160 ? 40 : 20) {
      const y = Y1(v);
      cx.beginPath();
      cx.moveTo(padL, y);
      cx.lineTo(W - padR, y);
      cx.stroke();
      cx.fillText(String(v), 4, y + 4);
    }
    const step = [50, 100, 200, 250, 500, 1e3].find((s) => (x1 - x0) / s < 9) || 1e3;
    for (let s = Math.ceil(x0 / step) * step; s <= x1; s += step) {
      const x = X(s);
      cx.beginPath();
      cx.moveTo(x, top);
      cx.lineTo(x, H - 20);
      cx.stroke();
      cx.fillText(s + " m", x + 3, H - 6);
    }
    cx.fillText("km/h", 4, top - 8);
    cx.fillText("\u0394 s", 4, top + h1 + gapH - 4);
    for (const k of CMP.A.corners) {
      const x = X(k.apex);
      if (x < padL || x > W - padR) continue;
      cx.fillStyle = col.fg;
      cx.font = `600 11px ${css("--lab")}`;
      cx.fillText("T" + k.n, x - 7, top - 8);
      cx.strokeStyle = col.line;
      cx.setLineDash([3, 4]);
      cx.beginPath();
      cx.moveTo(x, top);
      cx.lineTo(x, top + h1);
      cx.stroke();
      cx.setLineDash([]);
    }
    cx.font = `500 11px ${css("--lab")}`;
    const line = (arr, color, w) => {
      cx.strokeStyle = color;
      cx.lineWidth = w;
      cx.lineJoin = "round";
      cx.beginPath();
      for (let i = i0; i <= i1; i++) {
        const x = X(c.s[i]), y = Y1(arr[i]);
        i === i0 ? cx.moveTo(x, y) : cx.lineTo(x, y);
      }
      cx.stroke();
    };
    line(c.vA, col.a, 2);
    line(c.vB, col.b, 2);
    cx.strokeStyle = col.mut;
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(padL, y2c);
    cx.lineTo(W - padR, y2c);
    cx.stroke();
    cx.fillStyle = col.mut;
    cx.fillText("+" + dmax.toFixed(2), 4, y2c - h2 / 2 + 10);
    cx.fillText("\u2212" + dmax.toFixed(2), 4, y2c + h2 / 2);
    for (const [sign, color] of [[1, col.loss], [-1, col.gain]]) {
      cx.fillStyle = color;
      cx.globalAlpha = 0.28;
      cx.beginPath();
      cx.moveTo(X(c.s[i0]), y2c);
      for (let i = i0; i <= i1; i++) {
        const d = c.delta[i] - base;
        cx.lineTo(X(c.s[i]), sign * d > 0 ? Y2(c.delta[i]) : y2c);
      }
      cx.lineTo(X(c.s[i1]), y2c);
      cx.closePath();
      cx.fill();
      cx.globalAlpha = 1;
    }
    cx.strokeStyle = col.fg;
    cx.lineWidth = 1.6;
    cx.beginPath();
    for (let i = i0; i <= i1; i++) {
      const x = X(c.s[i]), y = Y2(c.delta[i]);
      i === i0 ? cx.moveTo(x, y) : cx.lineTo(x, y);
    }
    cx.stroke();
    const ro2 = $("#readout");
    if (st.hover != null && st.hover > padL) {
      const S = x0 + (st.hover - padL) / (W - padL - padR) * (x1 - x0), i = Math.max(0, Math.min(c.s.length - 1, Math.round(S / c.ds)));
      cx.strokeStyle = col.fg;
      cx.lineWidth = 1;
      cx.beginPath();
      cx.moveTo(st.hover, top);
      cx.lineTo(st.hover, H - 20);
      cx.stroke();
      for (const [arr, color] of [[c.vA, col.a], [c.vB, col.b]]) {
        cx.fillStyle = color;
        cx.beginPath();
        cx.arc(st.hover, Y1(arr[i]), 4, 0, 7);
        cx.fill();
      }
      ro2.hidden = false;
      ro2.innerHTML = `<b>${r0(c.s[i])} m</b><span class="ra">A ${c.vA[i].toFixed(0)} km/h</span><span class="rb">B ${c.vB[i].toFixed(0)} km/h</span><span>\u0394 ${fmtDelta(c.delta[i])} s</span>${c.gapB[i] != null ? `<span>B gap ahead ${c.gapB[i].toFixed(2)} s</span>` : ""}`;
      const left = st.hover + 14 + 170 > W ? st.hover - 184 : st.hover + 14;
      ro2.style.left = left + "px";
      ro2.style.top = top + 6 + "px";
    } else ro2.hidden = true;
  }
  async function onClick(e) {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act, id = b.dataset.id;
    if (act === "demo") return guard(async () => {
      b.disabled = true;
      await api.loadDemo();
      st.ref = st.cmp = null;
      await refresh();
      toast("Loaded 3 demo sessions (simulated data).");
      b.disabled = false;
    });
    if (act === "import") return importDialog();
    if (act === "edit") return editDialog(id);
    if (act === "del") {
      const m = st.sessions.find((x) => x.id === id);
      if (!confirm(`Delete "${m?.name}"? Its laps and notes are removed for everyone.`)) return;
      return guard(async () => {
        await api.deleteSession(id);
        delete st.cache[id];
        await refresh();
        toast("Session deleted.");
      });
    }
    if (act === "swap") {
      [st.ref, st.cmp] = [st.cmp, st.ref];
      return render();
    }
    if (act === "jira") return jiraDialog(+b.dataset.c);
    if (act === "close") return $("#dlg").close();
  }
  async function onChange(e) {
    const p = e.target.dataset.pick;
    if (!p) return;
    const [role, what] = p.split("-"), slot = role === "ref" ? "ref" : "cmp";
    await guard(async () => {
      if (what === "id") {
        const s = await session(e.target.value);
        st[slot] = { id: e.target.value, lap: s.stats.best ?? s.an[0].n };
      } else st[slot] = { ...st[slot], lap: +e.target.value };
      render();
    });
  }
  function openDlg(html) {
    const d = $("#dlg");
    d.innerHTML = html;
    d.showModal();
    return d;
  }
  var field = (id, label, val = "", type = "text", extra = "") => `<label class="f"><span>${label}</span><input id="${id}" type="${type}" value="${esc(val)}" ${extra}></label>`;
  function importDialog() {
    const d = openDlg(`<form method="dialog" class="dlg"><h2>Import telemetry</h2>
    <p class="muted">CSV from a data logger, lap timer app or racing sim. Needs <code>time_s</code> and <code>speed_kmh</code> (m/s and mph headers work too). Optional: <code>lap</code> to split laps, <code>gap_ahead_s</code> for traffic and dirty-air analysis.</p>
    <div class="row2">${field("i-name", "Session name", "", "text", 'required placeholder="FP1 \xB7 Driver A"')}${field("i-driver", "Driver", "")}</div>
    <div class="row2">${field("i-track", "Track", st.sessions[0]?.track || "")}${field("i-date", "Date and time", localNow(), "datetime-local")}</div>
    <label class="f"><span>CSV file</span><input id="i-file" type="file" accept=".csv,.txt,text/csv"></label>
    <label class="f"><span>\u2026or paste the data</span><textarea id="i-text" rows="6" spellcheck="false" placeholder="time_s, speed_kmh, lap&#10;0.0, 212.4, 1&#10;0.1, 214.0, 1"></textarea></label>
    <p id="i-prev" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Cancel</button><button type="button" class="pri" id="i-save" disabled>Save session</button></div></form>`);
    let parsed = null;
    const prev = () => {
      const txt = $("#i-text").value;
      parsed = null;
      $("#i-save").disabled = true;
      if (!txt.trim()) {
        $("#i-prev").textContent = "";
        return;
      }
      try {
        const p = parseCSV(txt), laps = splitLaps(p), an = laps.map(analyzeLap), stt = sessionStats(an);
        parsed = laps;
        $("#i-save").disabled = false;
        $("#i-prev").className = "prev ok";
        $("#i-prev").textContent = `${laps.length} lap${laps.length === 1 ? "" : "s"} found: ${an.map((a) => fmtLap(a.T) + (stt.valid.includes(a.n) ? "" : " (out/in)")).join(", ")} \xB7 ${an[0].corners.length} braking zones on lap ${an[0].n}${p.hasGap ? " \xB7 gap-ahead channel found" : ""}.`;
      } catch (err) {
        $("#i-prev").className = "prev bad";
        $("#i-prev").textContent = err.message;
      }
    };
    $("#i-text").oninput = prev;
    $("#i-file").onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      $("#i-text").value = await f.text();
      if (!$("#i-name").value) $("#i-name").value = f.name.replace(/\.[^.]+$/, "");
      prev();
    };
    $("#i-save").onclick = () => guard(async () => {
      if (!parsed) return;
      const name = $("#i-name").value.trim() || "Untitled session";
      const meta = await api.saveSession({ meta: { name, driver: $("#i-driver").value.trim(), track: $("#i-track").value.trim(), date: $("#i-date").value, conditions: {}, notes: "", issue: "" }, laps: parsed });
      d.close();
      st.cmp = { id: meta.id, lap: null };
      await refresh();
      toast(`Saved "${name}". Add weather and notes with Edit.`);
    });
  }
  function editDialog(id) {
    const m = st.sessions.find((x) => x.id === id);
    if (!m) return;
    const c = m.conditions || {}, w = c.weather || {};
    const d = openDlg(`<form method="dialog" class="dlg"><h2>Edit session</h2>
    <div class="row2">${field("e-name", "Session name", m.name)}${field("e-driver", "Driver", m.driver)}</div>
    <div class="row2">${field("e-track", "Track", m.track)}${field("e-date", "Date and time", (m.date || "").slice(0, 16), "datetime-local")}</div>
    <fieldset><legend>Weather</legend>
      <div class="row3">${field("e-place", "Find the track location", "", "text", 'placeholder="e.g. Silverstone"')}<button type="button" id="e-find">Search</button></div>
      <div id="e-places" class="places"></div>
      <div class="row3">${field("e-lat", "Latitude", m.lat ?? "", "number", 'step="0.0001"')}${field("e-lon", "Longitude", m.lon ?? "", "number", 'step="0.0001"')}<button type="button" id="e-wx">Fetch weather for this date</button></div>
      <div class="row4">${field("e-temp", "Air, \xB0C", w.temp ?? "", "number", 'step="0.1"')}${field("e-wind", "Wind, km/h", w.wind ?? "", "number", 'step="1"')}${field("e-rain", "Rain, mm/h", w.precip ?? "", "number", 'step="0.1"')}${field("e-hum", "Humidity, %", w.humidity ?? "", "number", 'step="1"')}</div>
      <p id="e-wxmsg" class="muted small">${w.source ? "Source: " + esc(w.source) + (w.time ? ", " + esc(w.time) : "") : "Fetch from Open-Meteo by location and date, or type the values."}</p>
    </fieldset>
    <fieldset><legend>Track and car</legend>
      <div class="row3">${field("e-ttemp", "Track temp, \xB0C", c.trackTemp ?? "", "number", 'step="0.5"')}<label class="f"><span>Surface</span><select id="e-surf">${["", "dry", "damp", "wet"].map((x) => `<option ${x === (c.surface || "") ? "selected" : ""} value="${x}">${x || "\u2014"}</option>`).join("")}</select></label>${field("e-tyre", "Tyres", c.tyre)}</div>
      ${field("e-setup", "Setup", c.setup, "text", 'placeholder="e.g. rear wing +1, brake bias 56%"')}
    </fieldset>
    <div class="row2">${field("e-issue", "Linked Jira issue", m.issue, "text", 'placeholder="e.g. RACE-12"')}<span></span></div>
    <label class="f"><span>Driver and engineer notes</span><textarea id="e-notes" rows="3">${esc(m.notes)}</textarea></label>
    <div class="dacts"><button type="button" data-act="close">Cancel</button><button type="button" class="pri" id="e-save">Save</button></div></form>`);
    let source = w.source || "manual", wtime = w.time || "";
    $("#e-find").onclick = () => guard(async () => {
      const q = $("#e-place").value.trim();
      if (!q) return;
      const res = await api.geocode({ q });
      $("#e-places").innerHTML = res.length ? res.map((p, i) => `<button type="button" data-i="${i}">${esc(p.name)}<small>${esc(p.region)}</small></button>`).join("") : '<span class="muted small">No places found.</span>';
      $("#e-places").querySelectorAll("button").forEach((bt) => bt.onclick = () => {
        const p = res[+bt.dataset.i];
        $("#e-lat").value = p.lat;
        $("#e-lon").value = p.lon;
        $("#e-places").innerHTML = `<span class="muted small">Using ${esc(p.name)}, ${esc(p.region)}</span>`;
      });
    });
    $("#e-wx").onclick = () => guard(async () => {
      const lat = $("#e-lat").value, lon = $("#e-lon").value, date = $("#e-date").value;
      if (!lat || !lon || !date) throw new Error("Set the location and the date first.");
      $("#e-wxmsg").textContent = "Fetching\u2026";
      const wx = await api.weather({ lat, lon, date });
      $("#e-temp").value = wx.temp ?? "";
      $("#e-wind").value = wx.wind ?? "";
      $("#e-rain").value = wx.precip ?? "";
      $("#e-hum").value = wx.humidity ?? "";
      source = wx.source;
      wtime = wx.time;
      $("#e-wxmsg").textContent = `Source: ${wx.source}, ${wx.time} local time.`;
    });
    ["e-temp", "e-wind", "e-rain", "e-hum"].forEach((k) => $("#" + k).oninput = () => {
      source = "manual";
    });
    $("#e-save").onclick = () => guard(async () => {
      const n = (k) => {
        const v = $("#" + k).value;
        return v === "" ? null : +v;
      };
      const patch = {
        name: $("#e-name").value.trim() || m.name,
        driver: $("#e-driver").value.trim(),
        track: $("#e-track").value.trim(),
        date: $("#e-date").value,
        lat: n("e-lat"),
        lon: n("e-lon"),
        issue: $("#e-issue").value.trim().toUpperCase(),
        notes: $("#e-notes").value.trim(),
        conditions: { weather: { temp: n("e-temp"), wind: n("e-wind"), precip: n("e-rain"), humidity: n("e-hum"), source, time: wtime }, trackTemp: n("e-ttemp"), surface: $("#e-surf").value, tyre: $("#e-tyre").value.trim(), setup: $("#e-setup").value.trim() }
      };
      await api.updateMeta(id, patch);
      if (st.cache[id]) st.cache[id].meta = { ...st.cache[id].meta, ...patch };
      d.close();
      await refresh();
      toast("Session updated.");
    });
  }
  async function jiraDialog(cornerN) {
    const { c, SA, SB, A, B: B2 } = CMP, f = c.corners.find((x) => x.n === cornerN);
    const summary = `T${f.n}: ${SB.meta.driver || "B"} loses ${f.loss.toFixed(2)} s vs ${SA.meta.driver || "A"}` + (f.causes[0] ? ` \u2014 ${f.causes[0]}` : "");
    const link = await pageLink();
    const lines = [
      `Found by Race Debrief comparing ${SB.meta.name} lap ${B2.n} (${fmtLap(B2.T)}) with reference ${SA.meta.name} lap ${A.n} (${fmtLap(A.T)}).`,
      "",
      `Corner T${f.n}: B loses ${f.loss.toFixed(3)} s (entry ${f.lossEntry.toFixed(3)} s, exit ${f.lossExit.toFixed(3)} s).`,
      ...f.causes.map((x) => "- " + x),
      `- brake point A ${r0(f.brakeA)} m, B ${r0(f.brakeB)} m; apex A ${r0(f.apexA)} km/h, B ${r0(f.apexB)} km/h`,
      "",
      ...(() => {
        const n = contextNotes(SA.meta, SB.meta);
        return n.length ? ["Context (correlation, not proof):", ...n.map((x) => "- " + x)] : [];
      })(),
      ...link ? ["", "Debrief page: " + link] : []
    ];
    const d = openDlg(`<form method="dialog" class="dlg"><h2>Create Jira task</h2>
    <label class="f"><span>Project</span><select id="j-proj"><option>Loading\u2026</option></select></label>
    ${field("j-sum", "Summary", summary)}
    <label class="f"><span>Description</span><textarea id="j-desc" rows="9">${esc(lines.join("\n"))}</textarea></label>
    ${inForge ? "" : '<p class="warn">Preview: in this standalone page no issue is created. Inside Atlassian the task is created in Jira as you.</p>'}
    <p id="j-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="j-go">Create task</button></div></form>`);
    guard(async () => {
      const ps = await jiraProjects();
      $("#j-proj").innerHTML = ps.map((p) => `<option value="${esc(p.key)}">${esc(p.name)} (${esc(p.key)})</option>`).join("") || '<option value="">No projects</option>';
    });
    $("#j-go").onclick = () => guard(async () => {
      const key = $("#j-proj").value;
      if (!key) throw new Error("Pick a Jira project.");
      $("#j-go").disabled = true;
      const res = await createJiraIssue({ projectKey: key, summary: $("#j-sum").value.trim(), lines: $("#j-desc").value.split("\n") });
      if (res.preview) {
        $("#j-msg").className = "prev ok";
        $("#j-msg").textContent = `Preview only \u2014 this would create a task in ${key}.`;
        $("#j-go").disabled = false;
        return;
      }
      if (!SB.meta.issue) {
        await api.updateMeta(SB.meta.id, { issue: res.key });
        SB.meta.issue = res.key;
      }
      $("#j-msg").className = "prev ok";
      $("#j-msg").innerHTML = `Created <b>${esc(res.key)}</b>. <button type="button" class="link" id="j-open">Open in Jira</button>`;
      $("#j-open").onclick = () => openIssue(res.key);
      refresh();
    });
  }
  shell();
  guard(refresh);
})();
