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
  function __propKey(x2) {
    return typeof x2 === "symbol" ? x2 : "".concat(x2);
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
  var round = (x2, d) => {
    const p = 10 ** d;
    return Math.round(x2 * p) / p;
  };
  var ALIASES = {
    t: ["t", "time", "time_s", "timestamp", "sec", "seconds", "session_time", "elapsed_time", "laptime_running"],
    v: ["v", "speed", "speed_kmh", "kmh", "kph", "velocity", "gps_speed", "ground_speed", "vehicle_speed", "speed_gps"],
    vms: ["speed_ms", "speed_m/s", "v_ms"],
    vmph: ["speed_mph", "mph"],
    lap: ["lap", "lap_number", "lapnumber", "lap_no", "lap_num", "lap_#"],
    gap: ["gap", "gap_ahead", "gap_ahead_s", "gap_s", "interval", "gap_to_car_ahead"],
    thr: ["throttle", "throttle_pos", "throttle_position", "throttle_pct", "tps", "accelerator", "gas", "pedal_throttle"],
    brk: ["brake", "brake_pos", "brake_position", "brake_pct", "brake_pressure", "brake_press", "pedal_brake"],
    lat: ["lat", "latitude", "gps_lat", "gps_latitude", "position_lat"],
    lon: ["lon", "lng", "long", "longitude", "gps_lon", "gps_long", "gps_lng", "gps_longitude", "position_long"]
  };
  var CHANNELS = ["gap", "thr", "brk", "lat", "lon"];
  function headerName(h) {
    const raw = String(h).toLowerCase().trim();
    const unit = ((raw.match(/[([]\s*([^)\]]+?)\s*[)\]]/) || [])[1] || "").replace(/\s/g, "");
    const name = raw.replace(/[([][^)\]]*[)\]]/g, "").trim().replace(/[\s\-.]+/g, "_").replace(/_+$/, "");
    return { name, unit };
  }
  function parseCSV(text) {
    const all = String(text).split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (!all.length) throw new Error("The file is empty.");
    const sepOf = (l) => l.includes("	") ? "	" : l.includes(";") ? ";" : l.includes(",") ? "," : /\s+/;
    const isNumRow = (l) => {
      const s = sepOf(l);
      const c = l.split(s).map((x2) => x2.trim().replace(/^"|"$/g, ""));
      return c.filter((x2) => x2 !== "" && isFinite(+(s === ";" || s === "	" ? x2.replace(",", ".") : x2))).length >= 2;
    };
    const firstData = all.findIndex(isNumRow);
    if (firstData < 0) throw new Error("No numeric rows found.");
    const headerLine = firstData > 0 ? all[firstData - 1] : null;
    const sep = sepOf(all[firstData]);
    const decimalComma = sep === ";" || sep === "	";
    const cells = (l) => l.split(sep).map((c) => c.trim().replace(/^"|"$/g, ""));
    const num = (c) => c === void 0 || c === "" ? NaN : +(decimalComma ? String(c).replace(",", ".") : c);
    let idx = { t: 0, v: 1 }, vScale = 1, tScale = 1;
    if (headerLine) {
      idx = {};
      cells(headerLine).forEach((h, i) => {
        const { name, unit } = headerName(h);
        for (const [key, al] of Object.entries(ALIASES)) {
          if (!al.includes(name) || key in idx) continue;
          idx[key] = i;
          if (key === "v" && /m\/s|mps/.test(unit)) vScale = 3.6;
          if (key === "v" && /mph/.test(unit)) vScale = 1.609344;
          if (key === "t" && unit === "ms") tScale = 1e-3;
        }
      });
      if (!("v" in idx) && "vms" in idx) {
        idx.v = idx.vms;
        vScale = 3.6;
      }
      if (!("v" in idx) && "vmph" in idx) {
        idx.v = idx.vmph;
        vScale = 1.609344;
      }
      if (!("t" in idx) || !("v" in idx)) throw new Error('Could not find time and speed columns. Use a header like "time_s, speed_kmh" (optional: lap, gap_ahead_s, throttle, brake, lat, lon).');
    }
    const has = Object.fromEntries(["lap", ...CHANNELS].map((k) => [k, k in idx]));
    if (has.lat !== has.lon) has.lat = has.lon = false;
    const rows = [];
    for (let i = firstData; i < all.length; i++) {
      const c = cells(all[i]);
      const t = num(c[idx.t]) * tScale, v = num(c[idx.v]) * vScale;
      if (!isFinite(t) || !isFinite(v)) continue;
      const r = { t, v };
      if (has.lap) r.lap = num(c[idx.lap]);
      for (const k of CHANNELS) if (has[k]) {
        const x2 = num(c[idx[k]]);
        r[k] = isFinite(x2) ? x2 : null;
      }
      rows.push(r);
    }
    if (rows.length < 20) throw new Error("Need at least 20 rows of data.");
    if (has.thr) {
      const m = Math.max(...rows.map((r) => r.thr ?? 0));
      if (m > 1.5) rows.forEach((r) => {
        if (r.thr != null) r.thr /= 100;
      });
    }
    if (has.brk) {
      const m = Math.max(...rows.map((r) => r.brk ?? 0));
      if (m > 0) rows.forEach((r) => {
        if (r.brk != null) r.brk /= m;
      });
    }
    return { rows, hasLap: has.lap, hasGap: has.gap, has };
  }
  function splitLaps(parsed) {
    const { rows, hasLap } = parsed, has = parsed.has || { gap: parsed.hasGap };
    const chans = CHANNELS.filter((k) => has[k]);
    const dig = { gap: 2, thr: 2, brk: 2, lat: 6, lon: 6 };
    const laps = [];
    let cur = null, prev = null;
    for (const r of rows) {
      const restart = prev && r.t < prev.t;
      if (!cur || restart || hasLap && r.lap !== prev.lap) {
        if (cur && !restart) cur.T = r.t - cur.t0;
        cur = { n: hasLap && isFinite(r.lap) ? r.lap : laps.length + 1, t0: r.t, t: [], v: [] };
        for (const k of chans) cur[k] = [];
        laps.push(cur);
      }
      cur.t.push(round(r.t - cur.t0, 3));
      cur.v.push(round(r.v, 2));
      for (const k of chans) cur[k].push(r[k] == null ? null : round(r[k], dig[k]));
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
    const t = lap.t, n = t.length, raw = lap.v.map((x2) => x2 / 3.6);
    const v = smooth(raw, 2), v1 = smooth(raw, 1);
    const acc = v.map((_, i) => {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      return (v[b] - v[a]) / (t[b] - t[a] || 1e-9);
    });
    const g = smooth(acc, 2).map((a) => a / G);
    const s = [0];
    for (let i = 1; i < n; i++) s.push(s[i - 1] + (v[i] + v[i - 1]) / 2 * (t[i] - t[i - 1]));
    const brk = lap.brk || null, thr = lap.thr || null;
    const gmin = Math.min(...g), gmax = Math.max(...g);
    const thr0 = Math.max(0.3, 0.35 * Math.abs(gmin));
    const zones = [];
    let z = null;
    for (let i = 0; i < n; i++) {
      if (g[i] < -thr0) {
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
      if (brk && brk[z2.i0] != null && brk[z2.i0] > 0.08) {
        while (b > 0 && (brk[b - 1] ?? 0) > 0.08 && t[z2.i0] - t[b - 1] < 2) b--;
      } else while (b > 0 && g[b - 1] < -0.25 * thr0 && t[z2.i0] - t[b - 1] < 1.5) b--;
      let j = z2.i1;
      while (j < n - 1 && !(g[j] < 0 && g[j + 1] >= 0) && t[j] - t[z2.i1] < 4) j++;
      let a = j;
      for (let q = Math.max(z2.i0, j - 5); q <= Math.min(n - 1, j + 5); q++) if (v1[q] < v1[a]) a = q;
      let pk = z2.i0;
      for (let q = z2.i0; q <= z2.i1; q++) if (g[q] < g[pk]) pk = q;
      let fullThr = null;
      if (thr) {
        let q = a;
        while (q < n - 1 && (thr[q] ?? 0) < 0.95 && t[q] - t[a] < 8) q++;
        if ((thr[q] ?? 0) >= 0.95) fullThr = s[q] - s[a];
      }
      return { n: k + 1, ib: b, ia: a, brake: s[b], vin: v[b] * 3.6, apex: s[a], vapex: v1[a] * 3.6, bzone: s[z2.i1] - s[b], gpeak: -g[pk], fullThr };
    });
    let it = 0;
    v.forEach((x2, i) => {
      if (x2 > v[it]) it = i;
    });
    let traffic = 0;
    if (lap.gap) {
      for (let i = 1; i < n; i++) if (lap.gap[i] != null && lap.gap[i] < TRAFFIC_GAP_S) traffic += s[i] - s[i - 1];
    }
    const dist = s[n - 1];
    return {
      n: lap.n,
      t,
      v,
      v1,
      g,
      s,
      gap: lap.gap || null,
      thr,
      brk,
      lat: lap.lat || null,
      lon: lap.lon || null,
      T: lap.T ?? t[n - 1],
      dist,
      corners,
      top: v[it] * 3.6,
      topAt: s[it],
      gmin,
      gmax,
      traffic: dist ? traffic / dist : 0
    };
  }
  function locate(an, S) {
    const s = an.s;
    if (S <= 0) return [0, 0, 0];
    if (S >= s[s.length - 1]) return [s.length - 1, s.length - 1, 0];
    let lo = 0, hi = s.length - 1;
    while (hi - lo > 1) {
      const m = lo + hi >> 1;
      if (s[m] <= S) lo = m;
      else hi = m;
    }
    return [lo, hi, (S - s[lo]) / (s[hi] - s[lo] || 1)];
  }
  function at(an, S, arr) {
    if (!arr) return null;
    const [lo, hi, f] = locate(an, S), a = arr[lo], b = arr[hi];
    if (a == null || b == null) return a ?? b ?? null;
    return a + (b - a) * f;
  }
  var near = (an, S, arr) => arr ? arr[locate(an, S)[0]] : null;
  function sessionStats(analyses) {
    if (!analyses.length) return { valid: [], best: null };
    const dists = analyses.map((a) => a.dist).sort((a, b) => a - b), dMed = dists[dists.length >> 1];
    const full = analyses.filter((a) => Math.abs(a.dist - dMed) / dMed < 0.05);
    const bestT = Math.min(...full.map((a) => a.T));
    const valid = full.filter((a) => a.T <= bestT * 1.07);
    const times = valid.map((a) => a.T), mean = times.reduce((p, x2) => p + x2, 0) / (times.length || 1);
    const sd = Math.sqrt(times.reduce((p, x2) => p + (x2 - mean) ** 2, 0) / (times.length || 1));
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
    return { T: sectors.reduce((p, x2) => p + x2.t, 0), sectors };
  }
  function compareLaps(A, B2) {
    const L = A.dist, ds = 2, N = Math.floor(L / ds) + 1, kB = B2.dist / L;
    const pedals = !!(A.thr && B2.thr), brakes = !!(A.brk && B2.brk), gps = !!(A.lat && A.lon);
    const o = { s: [], tA: [], tB: [], vA: [], vB: [], gapA: [], gapB: [], thrA: [], thrB: [], brkA: [], brkB: [], lat: [], lon: [] };
    for (let i = 0; i < N; i++) {
      const S = Math.min(i * ds, L), SB = S * kB;
      o.s.push(S);
      o.tA.push(at(A, S, A.t));
      o.vA.push(at(A, S, A.v) * 3.6);
      o.gapA.push(near(A, S, A.gap));
      o.tB.push(at(B2, SB, B2.t));
      o.vB.push(at(B2, SB, B2.v) * 3.6);
      o.gapB.push(near(B2, SB, B2.gap));
      if (pedals) {
        o.thrA.push(at(A, S, A.thr));
        o.thrB.push(at(B2, SB, B2.thr));
      }
      if (brakes) {
        o.brkA.push(at(A, S, A.brk));
        o.brkB.push(at(B2, SB, B2.brk));
      }
      if (gps) {
        o.lat.push(at(A, S, A.lat));
        o.lon.push(at(A, S, A.lon));
      }
    }
    const delta = o.tB.map((x2, i) => x2 - o.tA[i]);
    const idx = (S) => Math.max(0, Math.min(N - 1, Math.round(S / ds)));
    const cs = A.corners;
    const corners = cs.map((c, i) => {
      const b0 = i === 0 ? 0 : (cs[i - 1].apex + c.apex) / 2, b1 = i === cs.length - 1 ? L : (c.apex + cs[i + 1].apex) / 2;
      const m = B2.corners.map((x2) => ({ x: x2, d: Math.abs(x2.apex / kB - c.apex) })).sort((p, q) => p.d - q.d)[0];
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
        apex: c.apex,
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
        bzA: c.bzone,
        bzB: mb ? mb.bzone / kB : null,
        trafficA: inTraffic(o.gapA),
        trafficB: inTraffic(o.gapB),
        thrA: c.fullThr,
        thrB: mb ? mb.fullThr : null
      };
    });
    for (const c of corners) c.causes = causes(c);
    const findings = corners.filter((c) => c.loss > 0.04).sort((p, q) => q.loss - p.loss).slice(0, 4);
    const gains = corners.filter((c) => c.loss < -0.04).sort((p, q) => p.loss - q.loss).slice(0, 3);
    return {
      L,
      ds,
      s: o.s,
      vA: o.vA,
      vB: o.vB,
      delta,
      gapA: o.gapA,
      gapB: o.gapB,
      thrA: pedals ? o.thrA : null,
      thrB: pedals ? o.thrB : null,
      brkA: brakes ? o.brkA : null,
      brkB: brakes ? o.brkB : null,
      lat: gps ? o.lat : null,
      lon: gps ? o.lon : null,
      corners,
      findings,
      gains,
      total: B2.T - A.T
    };
  }
  function causes(c) {
    const out = [], r = Math.round;
    if (c.brakeDiff != null && c.brakeDiff < -6) out.push(`brakes ${r(-c.brakeDiff)} m earlier`);
    if (c.brakeDiff != null && c.brakeDiff > 6 && c.loss > 0) out.push(`brakes ${r(c.brakeDiff)} m later but does not carry the speed`);
    if (c.apexDiff != null && c.apexDiff < -2) out.push(`${r(-c.apexDiff)} km/h slower at the apex (${r(c.apexB)} vs ${r(c.apexA)})`);
    if (c.gB != null && c.gA - c.gB > 0.25 && c.brakeDiff != null && c.brakeDiff < -6) out.push(`peak braking ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g \u2014 not using the full grip on entry`);
    else if (c.gB != null && c.loss > 0 && c.lossEntry > c.lossExit && c.gA - c.gB > 0.15) out.push(`softer on the brakes: peak ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g, braking zone ${r(c.bzB)} m vs ${r(c.bzA)} m`);
    if (c.thrA != null && c.thrB != null && c.thrB - c.thrA > 15 && c.lossExit > 0.02) out.push(`full throttle ${r(c.thrB - c.thrA)} m later after the apex (${r(c.thrB)} vs ${r(c.thrA)} m)`);
    else if (c.loss > 0 && c.lossExit > 0.03 && c.lossExit > c.lossEntry) out.push("most of the loss is on the exit \u2014 later or more cautious on the throttle");
    if (c.trafficB > 0.3) out.push(`within ${TRAFFIC_GAP_S} s of a car ahead for ${r(c.trafficB * 100)}% of this corner \u2014 dirty air may explain part of the loss`);
    return out;
  }
  function contextNotes(a = {}, b = {}) {
    const ca = a.conditions || {}, cb = b.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {}, out = [];
    const cmp = (x2, y, lim, label, unit) => {
      if (x2 == null || y == null || x2 === "" || y === "" || Math.abs(x2 - y) < lim) return;
      out.push(`${label} was ${Math.abs(y - x2).toFixed(0)} ${unit} ${y < x2 ? "lower" : "higher"} for B (${(+y).toFixed(0)} vs ${(+x2).toFixed(0)} ${unit})`);
    };
    cmp(wa.temp, wb.temp, 4, "Air temperature", "\xB0C");
    cmp(ca.trackTemp, cb.trackTemp, 5, "Track temperature", "\xB0C");
    cmp(wa.wind, wb.wind, 12, "Wind", "km/h");
    if (ca.surface && cb.surface && ca.surface !== cb.surface) out.push(`Surface differs: ${ca.surface} for A, ${cb.surface} for B`);
    if ((wa.precip || 0) > 0.1 || (wb.precip || 0) > 0.1) out.push(`Rain recorded: ${(wa.precip || 0).toFixed(1)} mm/h for A, ${(wb.precip || 0).toFixed(1)} mm/h for B`);
    if (ca.tyre && cb.tyre && ca.tyre !== cb.tyre) out.push(`Different tyres: "${ca.tyre}" for A, "${cb.tyre}" for B`);
    if (ca.setup && cb.setup && ca.setup !== cb.setup) out.push(`Different setup: "${ca.setup}" for A, "${cb.setup}" for B`);
    return out;
  }
  function bestLap(S) {
    return S.an.find((a) => a.n === S.stats.best) || S.an[0];
  }
  function cornerLossAt(A, B2, apexA) {
    const c = compareLaps(A, B2);
    return c.corners.find((x2) => apexA >= x2.from && apexA <= x2.to) || null;
  }
  function fixChecks(list) {
    const byId = Object.fromEntries(list.map((S) => [S.meta.id, S])), out = [];
    for (const X of list) for (const f of X.meta.findings || []) {
      const ref = byId[f.refId];
      const item = { key: f.key || "", corner: f.corner, loss: f.loss, lap: f.lap, refLap: f.refLap, found: X.meta, ref: ref ? ref.meta : null, after: null, nowRef: null, vsBefore: null, verdict: "waiting", ctx: [] };
      out.push(item);
      if (!ref) {
        item.verdict = "reference deleted";
        continue;
      }
      const later = list.filter((Y2) => Y2 !== X && Y2.meta.driver === X.meta.driver && Y2.meta.track === X.meta.track && (Y2.meta.date || "") > (X.meta.date || "")).sort((p, q) => (p.meta.date || "").localeCompare(q.meta.date || ""));
      if (!later.length) continue;
      const Y = later[later.length - 1], R = ref.an.find((a) => a.n === f.refLap) || bestLap(ref), XL = X.an.find((a) => a.n === f.lap) || bestLap(X), YL = bestLap(Y);
      const rc = R.corners.find((c) => c.n === f.corner);
      if (!rc) continue;
      const now = cornerLossAt(R, YL, rc.apex), xApex = rc.apex * XL.dist / R.dist, vs = cornerLossAt(XL, YL, xApex);
      item.after = Y.meta;
      item.nowRef = now ? now.loss : null;
      item.vsBefore = vs ? vs.loss : null;
      item.ctx = contextNotes(X.meta, Y.meta);
      item.verdict = item.nowRef != null && item.nowRef <= 0.05 ? "fixed" : item.vsBefore != null && item.vsBefore < -0.05 ? "improved" : item.vsBefore != null && item.vsBefore > 0.05 ? "worse" : "no change";
    }
    return out;
  }
  var fixCtx = (c) => c.replace(/ for B\b/g, " afterwards").replace(/ for A\b/g, " before");
  function fixText(f) {
    const head = `${f.key || "No Jira issue yet"} \xB7 T${f.corner}: found in "${f.found.name}" (${fmtDelta(f.loss)} s vs "${f.ref ? f.ref.name : "?"}")`;
    if (!f.after) return `${head} \u2014 ${f.verdict === "waiting" ? "waiting for a newer session of the same driver on this track" : f.verdict}`;
    return `${head} \u2192 in "${f.after.name}": ${f.nowRef == null ? "?" : fmtDelta(f.nowRef)} s vs the reference, ${f.vsBefore == null ? "?" : fmtDelta(f.vsBefore)} s vs before \u2014 ${f.verdict.toUpperCase()}` + (f.ctx.length ? `. Conditions changed too: ${f.ctx.map(fixCtx).join("; ")}` : "");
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
    let i = h.time.findIndex((x2) => x2.slice(0, 13) === want);
    if (i < 0) i = 12;
    const val = (k) => h[k] && h[k][i] != null ? h[k][i] : null;
    return { temp: val("temperature_2m"), humidity: val("relative_humidity_2m"), precip: val("precipitation"), wind: val("wind_speed_10m"), cloud: val("cloud_cover"), time: h.time[i], source: "Open-Meteo" };
  }
  var geocodeUrl = (q) => `https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&format=json&name=${encodeURIComponent(q)}`;
  var fmtLap = (T) => T == null || !isFinite(T) ? "\u2014" : `${Math.floor(T / 60)}:${(T % 60).toFixed(3).padStart(6, "0")}`;
  var fmtDelta = (d) => (d >= 0 ? "+" : "\u2212") + Math.abs(d).toFixed(3);
  function contextFor(metaA, A, metaB, B2) {
    const ctx = contextNotes(metaA, metaB);
    if (B2.traffic > 0.05) ctx.push(`B spent ${Math.round(B2.traffic * 100)}% of the lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    if (A.traffic > 0.05) ctx.push(`A spent ${Math.round(A.traffic * 100)}% of the lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    return ctx;
  }
  var x = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function debriefStorage(metaA, A, metaB, B2, cmp, extra = {}) {
    const r02 = (v) => v == null || !isFinite(v) ? "\u2014" : String(Math.round(v));
    const row = (cells) => "<tr>" + cells.map((c) => `<td><p>${c}</p></td>`).join("") + "</tr>";
    const head = (cells) => "<tr>" + cells.map((c) => `<th><p>${c}</p></th>`).join("") + "</tr>";
    const ca = metaA.conditions || {}, cb = metaB.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {};
    const ctx = contextFor(metaA, A, metaB, B2);
    return [
      `<p><strong>${x(metaB.name)}</strong> lap ${B2.n} (${fmtLap(B2.T)}) against reference <strong>${x(metaA.name)}</strong> lap ${A.n} (${fmtLap(A.T)}): <strong>${fmtDelta(cmp.total)} s</strong>.</p>`,
      "<h2>Where B loses time</h2>",
      cmp.findings.length ? "<ol>" + cmp.findings.map((c) => `<li><p><strong>T${c.n}: ${fmtDelta(c.loss)} s</strong>${c.causes.length ? " \u2014 " + x(c.causes.join("; ")) : ""}</p></li>`).join("") + "</ol>" : "<p>No corner costs more than 0.04 s.</p>",
      cmp.gains.length ? "<h2>Where B is faster</h2><ul>" + cmp.gains.map((c) => `<li><p>T${c.n}: ${fmtDelta(c.loss)} s</p></li>`).join("") + "</ul>" : "",
      ctx.length ? "<h2>Context (correlation, not proof)</h2><ul>" + ctx.map((c) => `<li><p>${x(c)}</p></li>`).join("") + "</ul>" : "",
      "<h2>Corner by corner</h2><table><tbody>",
      head(["Corner", "Brake A, m", "Brake B, m", "Apex A, km/h", "Apex B, km/h", "Time B \u2212 A, s"]),
      ...cmp.corners.map((c) => row([`T${c.n}`, r02(c.brakeA), r02(c.brakeB), r02(c.apexA), r02(c.apexB), fmtDelta(c.loss)])),
      "</tbody></table>",
      "<h2>Conditions</h2><table><tbody>",
      head(["", "A", "B"]),
      row(["Air", wa.temp != null ? r02(wa.temp) + " \xB0C" : "\u2014", wb.temp != null ? r02(wb.temp) + " \xB0C" : "\u2014"]),
      row(["Track", ca.trackTemp != null ? r02(ca.trackTemp) + " \xB0C" : "\u2014", cb.trackTemp != null ? r02(cb.trackTemp) + " \xB0C" : "\u2014"]),
      row(["Surface", x(ca.surface || "\u2014"), x(cb.surface || "\u2014")]),
      row(["Tyres", x(ca.tyre || "\u2014"), x(cb.tyre || "\u2014")]),
      row(["Setup", x(ca.setup || "\u2014"), x(cb.setup || "\u2014")]),
      row(["Notes", x(metaA.notes || "\u2014"), x(metaB.notes || "\u2014")]),
      "</tbody></table>",
      extra.fixes && extra.fixes.length ? "<h2>Fix tracking</h2><ul>" + extra.fixes.map((f) => `<li><p>${x(fixText(f))}</p></li>`).join("") + "</ul>" : "",
      `<p><em>Generated by Race Debrief${extra.when ? " on " + x(extra.when) : ""}. Brake points come from the pedal trace or a(t) = dv/dt, apexes from v\u2032 = 0, corner times from \u0394(s) = \u222B(1/v_B \u2212 1/v_A) ds.</em></p>`
    ].join("");
  }
  function sessionToCSV(laps) {
    const has = (k) => laps.some((l) => l[k] && l[k].some((v) => v != null));
    const cols = [["time_s", null], ["speed_kmh", null], ["lap", null], ...[["gap", "gap_ahead_s"], ["thr", "throttle"], ["brk", "brake"], ["lat", "lat"], ["lon", "lon"]].filter(([k]) => has(k))];
    const out = [cols.map((c) => c[1] || c[0]).join(",")];
    let t0 = 0;
    for (const l of laps) {
      for (let i = 0; i < l.t.length; i++) {
        const row = [round(t0 + l.t[i], 2), l.v[i], l.n];
        for (const [k] of cols.slice(3)) row.push(l[k] && l[k][i] != null ? k === "thr" || k === "brk" ? Math.round(l[k][i] * 100) : l[k][i] : "");
        out.push(row.join(","));
      }
      t0 += l.T;
    }
    return out.join("\n") + "\n";
  }
  var TRACK = {
    name: "Demo Circuit",
    L: 3600,
    lat: 52.2,
    lon: -0.88,
    //         dist, apex km/h, turn (deg, + right)
    corners: [[420, 88, 90], [900, 145, 45], [1230, 98, -70], [1760, 72, 150], [2200, 165, 30], [2640, 110, 80], [3080, 82, -120], [3400, 140, 60]]
  };
  var GEOM = null;
  function trackGeometry() {
    if (GEOM) return GEOM;
    const { L, corners } = TRACK, n = L;
    const R = corners.filter((c) => c[2] > 0).reduce((p, c) => p + c[2], 0), Lf = corners.filter((c) => c[2] < 0).reduce((p, c) => p - c[2], 0);
    const k = (360 + Lf) / R;
    const kap = new Float64Array(n);
    for (const [d, v, deg] of corners) {
      const ang = (deg > 0 ? deg * k : deg) * Math.PI / 180, r = (v / 3.6) ** 2 / (1.8 * G), arc = Math.abs(ang) * r;
      const w = Math.max(20, arc);
      for (let s = Math.floor(d - w); s <= Math.ceil(d + w); s++) {
        const u = (s - d) / w;
        if (Math.abs(u) > 1) continue;
        kap[(s + n) % n] += ang / w * 0.5 * (1 + Math.cos(Math.PI * u));
      }
    }
    const xs = [0], ys = [0];
    let th = 0;
    for (let s = 1; s < n; s++) {
      th += kap[s - 1];
      xs.push(xs[s - 1] + Math.sin(th));
      ys.push(ys[s - 1] + Math.cos(th));
    }
    const ex = xs[n - 1] + Math.sin(th) - xs[0], ey = ys[n - 1] + Math.cos(th) - ys[0];
    const m = 111320, lat = [], lon = [];
    for (let s = 0; s < n; s++) {
      const X = xs[s] - ex * s / n, Y = ys[s] - ey * s / n;
      lat.push(TRACK.lat + Y / m);
      lon.push(TRACK.lon + X / (m * Math.cos(TRACK.lat * Math.PI / 180)));
    }
    return GEOM = { lat, lon };
  }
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
    const accN = (v2) => Math.max(0.4, 8.5 * (1 - (v2 / vmax) ** 2));
    const acc = (v2, s) => accN(v2) * (sinceApex[s] < 160 ? prof.exit?.[prevC[s]] || 1 : 1);
    const brk = (v2, s) => (12.5 + 16e-4 * v2 * v2) * (prof.brake?.[nextC[s]] || 1);
    const v = new Float64Array(2 * n);
    v[0] = opts.v0 || 40;
    for (let i = 0; i < 2 * n - 1; i++) v[i + 1] = Math.min(cap[i + 1], Math.sqrt(v[i] * v[i] + 2 * acc(v[i], i)));
    for (let i = 2 * n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * brk(v[i + 1], i + 1)));
    const off = opts.outLap ? 0 : n, vs = Array.from(v.slice(off, off + n)).map((x2) => opts.outLap ? x2 * 0.93 : x2);
    const thr = [], brkp = [];
    for (let s = 0; s < n; s++) {
      const a = (vs[(s + 1) % n] ** 2 - vs[s] ** 2) / 2;
      if (a < -1) {
        brkp.push(Math.min(1, -a / 20));
        thr.push(0);
      } else {
        brkp.push(0);
        const want = Math.min(1, Math.max(0.12, 0.12 + 0.88 * a / accN(vs[s])));
        thr.push(Math.min(want, (thr[s - 1] ?? 0) + 0.025));
      }
    }
    return { vs, thr, brk: brkp };
  }
  function lapRows(sim, rnd, lapNo, t0, gapFn) {
    const { vs, thr, brk } = sim, n = vs.length, t = [0], g = trackGeometry();
    for (let i = 1; i < n; i++) t.push(t[i - 1] + 2 / (vs[i] + vs[i - 1]));
    const T = t[n - 1] + 2 / (vs[n - 1] + vs[0]), rows = [];
    for (let k = 0, j = 0; k * 0.1 < T; k++) {
      const tt = k * 0.1;
      while (j < n - 2 && t[j + 1] < tt) j++;
      const f = Math.min(1, Math.max(0, (tt - t[j]) / (t[j + 1] - t[j]))), vv = vs[j] + (vs[j + 1] - vs[j]) * f;
      const r = { t: round(t0 + tt, 2), v: round(vv * 3.6 + rnd() * 1, 1), lap: lapNo, thr: round(thr[j], 2), brk: round(brk[j], 2), lat: round(g.lat[j] + rnd() * 2e-6, 6), lon: round(g.lon[j] + rnd() * 3e-6, 6) };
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
      const sim = simLap(prof, rnd, o);
      const gapFn = gapPlan ? (s, r) => o.traffic && s >= o.traffic[0] && s <= o.traffic[1] ? 0.65 + r() * 0.4 : 3 + Math.abs(r()) * 4 + s / 900 : null;
      const out = lapRows(sim, rnd, i + 1, t0, gapFn);
      rows = rows.concat(out.rows);
      t0 += out.T;
    });
    return { meta, laps: splitLaps({ rows, hasLap: true, has: { gap: !!gapPlan, thr: true, brk: true, lat: true, lon: true } }) };
  }
  function demoSessions() {
    const base = { track: TRACK.name, lat: TRACK.lat, lon: TRACK.lon, demo: true };
    const list = [
      buildSession(
        {
          ...base,
          id: "demo-fp1-a",
          name: "FP1 \xB7 Driver A",
          driver: "Driver A",
          date: "2026-11-14T10:30",
          conditions: { weather: { temp: 21, humidity: 55, precip: 0, wind: 9, cloud: 20, source: "sample" }, trackTemp: 33, surface: "dry", tyre: "Soft (new)", setup: "Baseline" },
          notes: "Reference run. Car balanced, slight understeer in T6.",
          issue: "",
          findings: []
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
          issue: "",
          findings: [{ key: "", corner: 4, loss: 0.287, refId: "demo-fp1-a", refLap: 2, lap: 2, created: "2026-11-14T12:10" }]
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
          issue: "",
          findings: []
        },
        { brake: { 3: 0.95, 6: 0.9 }, apex: { 1: -0.04 }, exit: { 5: 0.9 }, vmax: 0.99 },
        [{ outLap: true, v0: 15, cold: 0.97 }, { cold: 0.985 }, {}, {}],
        37,
        true
      )
    ];
    const f = list[1].meta.findings[0], A = analyzeLap(list[0].laps[f.refLap - 1]), B2 = analyzeLap(list[1].laps[f.lap - 1]);
    const c = compareLaps(A, B2).corners.find((x2) => x2.n === f.corner);
    if (c) f.loss = round(c.loss, 3);
    return list;
  }
  var LAP_FIELDS = ["n", "T", "t", "v", ...CHANNELS];
  function fitLap(lap, maxChars = 2e5) {
    let l = Object.fromEntries(LAP_FIELDS.filter((k) => lap[k] != null).map((k) => [k, lap[k]]));
    while (JSON.stringify(l).length > maxChars && l.t.length > 200) {
      const half = {};
      for (const [k, v] of Object.entries(l)) half[k] = Array.isArray(v) ? v.filter((_, i) => i % 2 === 0) : v;
      l = half;
    }
    return l;
  }
  function pickIssueType(types = []) {
    const std = types.filter((t) => !t.subtask && (t.hierarchyLevel == null ? !/epic|эпик/i.test(t.name) : t.hierarchyLevel === 0));
    return std.find((t) => /^(task|задача|tâche|aufgabe|tarea|tarefa|attività|zadanie|görev)$/i.test(t.name.trim())) || std.find((t) => /story|история/i.test(t.name)) || std[0] || null;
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
      db.laps[id] = laps.map((l) => fitLap(l, 12e4));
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
    const type = pickIssueType(tj.issueTypes || tj.values || []);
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
  async function jiraStatuses(keys) {
    if (!inForge || !keys.length) return {};
    const out = {};
    await Promise.all(keys.map(async (k) => {
      try {
        const r = await requestJira(`/rest/api/3/issue/${encodeURIComponent(k)}?fields=status`);
        if (r.ok) {
          const j = await r.json();
          out[k] = { name: j.fields.status.name, cat: j.fields.status.statusCategory?.key };
        }
      } catch {
      }
    }));
    return out;
  }
  async function publishPage({ title, storage }) {
    if (!inForge) return { preview: true };
    const b = await bridge(), c = await b.view.getContext(), pageId = c.extension?.content?.id;
    if (!pageId) throw new Error("Open the macro on a saved Confluence page to publish.");
    const pr = await b.requestConfluence(`/wiki/api/v2/pages/${pageId}`);
    if (!pr.ok) throw new Error("Could not read this page (" + pr.status + ")");
    const page = await pr.json();
    const r = await b.requestConfluence("/wiki/api/v2/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ spaceId: page.spaceId, status: "current", title, parentId: pageId, body: { representation: "storage", value: storage } })
    });
    const j = await r.json();
    if (!r.ok) throw new Error((j.errors || []).map((e) => e.title || e.detail).join(" ") || "Confluence error " + r.status);
    return { id: j.id, url: (c.siteUrl || "") + "/wiki" + (j._links?.webui || "") };
  }
  async function openUrl(url) {
    if (inForge) (await bridge()).router.open(url);
    else window.open(url, "_blank", "noopener");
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
  var st = { sessions: [], cache: {}, ref: null, cmp: null, view: null, hoverS: null, statuses: {} };
  var $ = (s) => document.querySelector(s);
  var esc = (x2) => String(x2 ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var r0 = (x2) => x2 == null || !isFinite(x2) ? "\u2014" : String(Math.round(x2));
  var localNow = () => {
    const d = /* @__PURE__ */ new Date();
    return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  };
  var fmtDate = (d) => d ? new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "\u2014";
  var TOUR_KEY = "race-debrief:tour-done";
  var PROJ_KEY = "race-debrief:jira-project";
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
    for (const m of st.sessions) if (st.cache[m.id]) st.cache[m.id].meta = m;
    if (!st.sessions.length) {
      st.ref = st.cmp = null;
      return render();
    }
    await Promise.all(ids.map(session));
    const pick = (cur, id0) => {
      const id = cur && ids.includes(cur.id) ? cur.id : id0, s = st.cache[id];
      return { id, lap: cur && cur.id === id && s.an.some((a) => a.n === cur.lap) ? cur.lap : s.stats.best ?? s.an[0].n };
    };
    const order = [...st.sessions].sort((a, b) => (a.date || "").localeCompare(b.date || "")).map((m) => m.id);
    st.ref = pick(st.ref, order[0]);
    st.cmp = pick(st.cmp, order[1] ?? order[0]);
    const keys = [...new Set(st.sessions.flatMap((m) => (m.findings || []).map((f) => f.key)).filter(Boolean))];
    st.statuses = await jiraStatuses(keys).catch(() => ({}));
    render();
    let seen = false;
    try {
      seen = !!localStorage.getItem(TOUR_KEY);
    } catch {
    }
    if (!seen && !refresh.tourShown) {
      refresh.tourShown = true;
      setTimeout(() => tour(0), 400);
    }
  }
  function shell() {
    document.body.innerHTML = `
  <header class="bar">
    <div class="brand"><span class="logo" aria-hidden="true"><i></i><i></i><i></i></span><div><b>Race Debrief</b><small>Lap telemetry \u2192 team decisions</small></div></div>
    <div class="acts"><button class="pri" data-act="import">Import CSV</button><button data-act="demo">Load demo sessions</button><button data-act="tour" aria-label="Guided tour" title="Guided tour">?</button></div>
  </header>
  ${inForge ? "" : '<p class="note">Standalone preview. Data stays in this browser. Inside Confluence the same app stores sessions for the whole team, creates real Jira issues and pages, and answers questions through a Rovo agent.</p>'}
  <main>
    <section id="sessions"></section>
    <section id="fixes"></section>
    <section id="compare"></section>
    <section id="results"></section>
  </main>
  <dialog id="dlg"></dialog><div id="toast" role="status"></div><div id="tour" hidden></div>`;
    document.body.addEventListener("click", onClick);
    document.body.addEventListener("change", onChange);
  }
  function render() {
    renderSessions();
    renderFixes();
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
    return out.map((x2) => `<span class="chip">${esc(x2)}</span>`).join("") + (m.issue ? `<span class="chip iss" title="Change applied in this session">${esc(m.issue)}</span>` : "");
  }
  function channels(id) {
    const s = st.cache[id];
    if (!s) return "";
    const l = s.laps[0] || {}, out = [];
    if (l.gap) out.push("gap");
    if (l.thr) out.push("throttle");
    if (l.brk) out.push("brake");
    if (l.lat) out.push("GPS");
    return out.length ? `<small class="chan">+ ${out.join(" \xB7 ")}</small>` : "";
  }
  function renderSessions() {
    const el = $("#sessions");
    if (!st.sessions.length) {
      el.innerHTML = `<div class="empty"><h2>No sessions yet</h2>
      <ol class="how"><li><b>Load the demo</b> to see a full debrief of three simulated sessions.</li><li><b>Import a CSV</b> from your data logger, lap-timer app or sim \u2014 only time and speed are required.</li><li><b>Compare laps</b>, turn findings into Jira tasks and let Race Debrief check whether the fix worked.</li></ol>
      <div class="acts"><button class="pri" data-act="demo">Load demo sessions</button><button data-act="import">Import CSV</button><button data-act="template">Download CSV template</button></div></div>`;
      return;
    }
    el.innerHTML = `<div class="card" id="libcard"><div class="chead"><h3>Session library</h3><span class="muted">${st.sessions.length} session${st.sessions.length === 1 ? "" : "s"}</span></div>
    <div class="scroll"><table class="lib"><thead><tr><th>Session</th><th>Track \xB7 date</th><th>Conditions</th><th class="num">Laps</th><th class="num">Best</th><th></th></tr></thead><tbody>
    ${st.sessions.map((m) => {
      const s = st.cache[m.id], best = s ? s.stats.bestT : Math.min(...(m.laps || []).map((l) => l.T));
      const roles = (st.ref?.id === m.id ? '<span class="role a">A</span>' : "") + (st.cmp?.id === m.id ? '<span class="role b">B</span>' : "");
      return `<tr><td>${roles}<b>${esc(m.name)}</b><small>${esc(m.driver || "")}${m.demo ? " \xB7 demo data" : ""}</small>${channels(m.id)}</td>
        <td>${esc(m.track || "\u2014")}<small>${fmtDate(m.date)}</small></td><td><div class="chips">${chips(m)}</div></td>
        <td class="num">${(m.laps || []).length}</td><td class="num mono">${fmtLap(best)}</td>
        <td class="r nowrap"><button data-act="edit" data-id="${m.id}">Edit</button> <button class="ghost" data-act="del" data-id="${m.id}" aria-label="Delete ${esc(m.name)}">Delete</button></td></tr>`;
    }).join("")}</tbody></table></div></div>`;
  }
  var FIXES = [];
  function renderFixes() {
    const el = $("#fixes");
    if (!st.sessions.length) {
      el.innerHTML = "";
      FIXES = [];
      return;
    }
    FIXES = fixChecks(Object.values(st.cache));
    const badge = (v) => `<span class="verdict v-${v.replace(/\s/g, "-")}">${esc(v)}</span>`;
    const status = (k) => {
      const s = st.statuses[k];
      return s ? `<span class="jst ${s.cat === "done" ? "done" : ""}">${esc(s.name)}</span>` : "";
    };
    el.innerHTML = `<div class="card" id="fixcard"><div class="chead"><h3>Fix tracking</h3><span class="muted">Did the action on a finding actually help?</span></div>
    ${FIXES.length ? `<div class="scroll"><table class="fixes"><thead><tr><th>Issue</th><th>Corner</th><th>Found in</th><th class="num">Then vs ref</th><th>Checked in</th><th class="num">Now vs ref</th><th class="num">Change</th><th>Verdict</th></tr></thead><tbody>
      ${FIXES.map((f) => `<tr><td>${f.key ? `<span class="chip iss">${esc(f.key)}</span> ${status(f.key)}` : f.ref ? `<button data-act="jira-fix" data-sid="${esc(f.found.id)}" data-lap="${f.lap || ""}" data-ref="${esc(f.ref.id)}" data-rlap="${f.refLap || ""}" data-c="${f.corner}">Create Jira task</button>` : '<span class="muted">no issue</span>'}</td><td><b>T${f.corner}</b></td><td>${esc(f.found.name)}<small>vs ${esc(f.ref ? f.ref.name : "\u2014")}</small></td>
        <td class="num mono loss">${fmtDelta(f.loss)}</td><td>${f.after ? esc(f.after.name) : '<span class="muted">no newer session yet</span>'}</td>
        <td class="num mono">${f.nowRef == null ? "\u2014" : fmtDelta(f.nowRef)}</td><td class="num mono ${f.vsBefore < 0 ? "gain" : f.vsBefore > 0 ? "loss" : ""}">${f.vsBefore == null ? "\u2014" : fmtDelta(f.vsBefore)}</td><td>${badge(f.verdict)}</td></tr>
        ${f.ctx.length ? `<tr class="sub"><td colspan="8">Conditions also changed: ${esc(f.ctx.map(fixCtx).join(" \xB7 "))} \u2014 so part of the change may come from them.</td></tr>` : ""}`).join("")}
      </tbody></table></div>` : `<p class="muted">Create a Jira task from a finding below. After the same driver's next session on this track, Race Debrief checks that corner again and tells you whether the fix worked.</p>`}</div>`;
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
  function contextList(SA, SB, A, B2) {
    const ctx = contextNotes(SA.meta, SB.meta);
    if (B2.traffic > 0.05) ctx.push(`B spent ${r0(B2.traffic * 100)}% of this lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    if (A.traffic > 0.05) ctx.push(`A spent ${r0(A.traffic * 100)}% of this lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
    return ctx;
  }
  function gainWhy(g) {
    const w = [];
    if (g.brakeDiff != null && g.brakeDiff > 6) w.push(`brakes ${r0(g.brakeDiff)} m later`);
    if (g.apexDiff != null && g.apexDiff > 2) w.push(`${r0(g.apexDiff)} km/h faster at the apex`);
    if (g.thrA != null && g.thrB != null && g.thrA - g.thrB > 15) w.push(`full throttle ${r0(g.thrA - g.thrB)} m earlier`);
    else if (g.lossExit < -0.03 && g.lossExit < g.lossEntry) w.push("better exit");
    return w.length ? " \xB7 " + w.join(", ") : "";
  }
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
    const ctx = contextList(SA, SB, A, B2), sb = SB.stats, same = SA.meta.track && SA.meta.track === SB.meta.track;
    const trackedKey = (n) => ((SB.meta.findings || []).find((x2) => x2.corner === n && x2.refId === SA.meta.id) || {}).key;
    const findings = c.findings.map((f) => `<li class="find"><div class="fh"><b>T${f.n}</b><span class="loss mono">${fmtDelta(f.loss)} s</span>
      ${trackedKey(f.n) ? `<span class="chip iss" title="Tracked in fix tracking">${esc(trackedKey(f.n))}</span>` : `<button data-act="jira" data-c="${f.n}">Create Jira task</button>`}</div>
      <ul>${(f.causes.length ? f.causes : ["time is lost evenly through the corner \u2014 compare lines on video"]).map((x2) => `<li>${esc(x2)}</li>`).join("")}</ul></li>`).join("");
    el.innerHTML = `
  <div class="kpis">
    <div class="kpi a"><span>Lap A</span><b class="mono">${fmtLap(A.T)}</b><small>${esc(SA.meta.name)}, lap ${A.n}</small></div>
    <div class="kpi b"><span>Lap B</span><b class="mono">${fmtLap(B2.T)}</b><small>${esc(SB.meta.name)}, lap ${B2.n}</small></div>
    <div class="kpi"><span>Gap B \u2212 A</span><b class="mono ${c.total > 0 ? "loss" : "gain"}">${fmtDelta(c.total)} s</b><small>${c.total > 0 ? "B is slower" : "B is faster"}</small></div>
    <div class="kpi"><span>Theoretical best \xB7 B</span><b class="mono">${fmtLap(sb.theoretical?.T)}</b><small>best of 20 mini-sectors, ${sb.valid.length} laps</small></div>
    <div class="kpi"><span>Consistency \xB7 B</span><b class="mono">\xB1${(sb.sd || 0).toFixed(3)} s</b><small>spread of valid lap times</small></div>
  </div>
  ${same ? "" : '<p class="warn">These sessions are on different tracks \u2014 the comparison is only meaningful on the same circuit.</p>'}
  <div class="card chartcard" id="chartcard">
    <div class="chead"><h3>Speed${c.thrA ? ", pedals" : ""} and time delta along the lap</h3><div class="legend"><span class="la">A</span><span class="lb">B</span><span class="lt">B in traffic (&lt; ${TRAFFIC_GAP_S} s)</span>${c.thrA ? '<span class="lp">throttle solid \xB7 brake dashed</span>' : ""}<span class="ld">\u0394 time: above 0 = B losing</span></div></div>
    <div class="cvwrap"><canvas id="cv" aria-label="Speed, pedals and time delta of both laps along the lap"></canvas><div id="readout" hidden></div></div>
    <div class="strip" id="strip" aria-label="Mini-sectors: who is faster"></div>
    <p class="hint">Mini-sectors: blue = A faster, amber = B faster. Ctrl + wheel to zoom, drag to pan, double-click to reset.</p>
  </div>
  <div class="grid2">
    <div class="card" id="debrief"><div class="chead"><h3>Debrief</h3><button data-act="publish">Publish to Confluence</button></div>
      ${c.findings.length ? `<p class="lead">Where B loses time, largest first:</p><ol class="finds">${findings}</ol>` : '<p class="lead">B loses no more than 0.04 s in any corner.</p>'}
      ${c.gains.length ? `<p class="lead">Where B is faster:</p><ul class="gains">${c.gains.map((g) => `<li><b>T${g.n}</b> <span class="gain mono">${fmtDelta(g.loss)} s</span>${gainWhy(g)}</li>`).join("")}</ul>` : ""}
      ${ctx.length ? `<div class="ctx"><p class="lead">Context that may explain part of the difference</p><ul>${ctx.map((x2) => `<li>${esc(x2)}</li>`).join("")}</ul><p class="muted small">Correlation, not proof: the app records conditions next to the data so the team can judge, it does not model their effect.</p></div>` : ""}
    </div>
    <div class="stack">
      ${c.lat ? `<div class="card" id="mapcard"><div class="chead"><h3>Track map</h3><div class="legend"><span class="la">A faster</span><span class="lb">B faster</span></div></div><div class="mapwrap"><canvas id="map" aria-label="Track map coloured by which lap is faster"></canvas></div><p class="hint">From the GPS channel of lap A. Hover the map or the chart \u2014 both follow.</p></div>` : ""}
      <div class="card"><h3>Conditions and notes</h3>${condTable(SA.meta, SB.meta, A, B2)}</div>
    </div>
  </div>
  <div class="card"><h3>Corner by corner</h3><div class="scroll"><table class="corners"><thead><tr><th>Corner</th><th class="num">Brake A, m</th><th class="num">Brake B, m</th><th class="num">Apex A, km/h</th><th class="num">Apex B, km/h</th><th class="num">Peak g A / B</th>${c.thrA ? '<th class="num">Full throttle after apex A / B, m</th>' : ""}<th class="num">Time B \u2212 A</th></tr></thead><tbody>
    ${c.corners.map((x2) => `<tr><td><b>T${x2.n}</b></td><td class="num">${r0(x2.brakeA)}</td><td class="num">${r0(x2.brakeB)}</td><td class="num">${r0(x2.apexA)}</td><td class="num">${r0(x2.apexB)}</td><td class="num">${x2.gA.toFixed(1)} / ${x2.gB == null ? "\u2014" : x2.gB.toFixed(1)}</td>${c.thrA ? `<td class="num">${r0(x2.thrA)} / ${r0(x2.thrB)}</td>` : ""}<td class="num mono ${x2.loss > 0.04 ? "loss" : x2.loss < -0.04 ? "gain" : ""}">${fmtDelta(x2.loss)}</td></tr>`).join("")}
    </tbody></table></div>
    <p class="muted small">Brake point: brake pedal above 8 % when logged, otherwise the onset of braking in a(t) = dv/dt. Apex: v\u2032 = 0 with v\u2033 &gt; 0, the slowest point. Corner times come from \u0394(s) = \u222B(1/v<sub>B</sub> \u2212 1/v<sub>A</sub>) ds over each corner's stretch of track, so they add up to the lap gap.</p></div>`;
    strip();
    setupChart();
    setupMap();
  }
  function condTable(ma, mb, A, B2) {
    const ca = ma.conditions || {}, cb = mb.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {};
    const row = (k, a, b) => `<tr><th>${k}</th><td>${a ?? "\u2014"}</td><td>${b ?? "\u2014"}</td></tr>`;
    const deg = (x2) => x2 == null || x2 === "" ? null : `${r0(x2)} \xB0C`;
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
    ${row("Change applied", ma.issue ? `<span class="chip iss">${esc(ma.issue)}</span>` : null, mb.issue ? `<span class="chip iss">${esc(mb.issue)}</span>` : null)}
    ${row("Notes", esc(ma.notes), esc(mb.notes))}
  </tbody></table></div><button class="link" data-act="edit" data-id="${mb.id}">Edit B's conditions and notes</button>`;
  }
  function strip() {
    const { c } = CMP, K = 20, el = $("#strip"), di = (s) => c.delta[Math.min(c.delta.length - 1, Math.round(s / c.ds))];
    const cells = [];
    let mx2 = 0;
    for (let k = 0; k < K; k++) {
      const d = di(c.L * (k + 1) / K) - di(c.L * k / K);
      cells.push(d);
      mx2 = Math.max(mx2, Math.abs(d));
    }
    el.innerHTML = cells.map((d, k) => `<i class="${Math.abs(d) < 0.01 ? "fe" : d > 0 ? "fa" : "fb"}" style="--k:${(0.25 + 0.75 * Math.abs(d) / (mx2 || 1)).toFixed(2)}" title="Mini-sector ${k + 1}: ${d > 0 ? "A" : "B"} faster by ${Math.abs(d).toFixed(3)} s"></i>`).join("");
  }
  var cv;
  var cx;
  var W = 0;
  var H = 0;
  var dpr = 1;
  var ro;
  var drag = null;
  var geo = { padL: 44, padR: 10 };
  var css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
  var colors = () => ({ a: css("--a"), b: css("--b"), fg: css("--fg"), mut: css("--mut"), line: css("--line"), traffic: css("--traffic"), card: css("--card"), lab: css("--lab") });
  var pxToS = (px) => st.view.x0 + Math.max(0, px - geo.padL) / (W - geo.padL - geo.padR) * (st.view.x1 - st.view.x0);
  function setupChart() {
    cv = $("#cv");
    cx = cv.getContext("2d");
    ro?.disconnect();
    ro = new ResizeObserver(() => {
      sizeChart();
      sizeMap();
    });
    ro.observe(cv.parentElement);
    cv.onmousemove = (e) => {
      const r = cv.getBoundingClientRect();
      if (drag) {
        const dx = (e.clientX - drag.x) / (W - geo.padL - geo.padR) * (drag.x1 - drag.x0);
        setView(drag.x0 - dx, drag.x1 - dx);
        return;
      }
      const px = e.clientX - r.left;
      st.hoverS = px > geo.padL ? pxToS(px) : null;
      redraw();
    };
    cv.onmouseleave = () => {
      st.hoverS = null;
      drag = null;
      redraw();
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
      const r = cv.getBoundingClientRect(), f = Math.max(0, (e.clientX - r.left - geo.padL) / (W - geo.padL - geo.padR)), span = st.view.x1 - st.view.x0, ns = Math.min(st.view.L, Math.max(150, span * (e.deltaY > 0 ? 1.25 : 0.8))), c0 = st.view.x0 + f * span;
      setView(c0 - f * ns, c0 - f * ns + ns);
    };
    cv.ontouchstart = (e) => {
      const r = cv.getBoundingClientRect();
      st.hoverS = pxToS(e.touches[0].clientX - r.left);
      redraw();
    };
    cv.ontouchmove = cv.ontouchstart;
    sizeChart();
  }
  function redraw() {
    drawChart();
    drawMap();
  }
  function setView(a, b) {
    const L = st.view.L, w = b - a;
    a = Math.max(0, Math.min(L - w, a));
    st.view.x0 = a;
    st.view.x1 = a + w;
    drawChart();
  }
  function sizeChart() {
    if (!cv) return;
    const r = cv.parentElement.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;
    W = r.width;
    H = Math.max(330, Math.min(500, W * (CMP?.c.thrA ? 0.58 : 0.5)));
    cv.style.height = H + "px";
    cv.width = W * dpr;
    cv.height = H * dpr;
    drawChart();
  }
  function drawChart() {
    if (!CMP || !cx || !W) return;
    const { c } = CMP, { x0, x1 } = st.view, col = colors();
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    const padL = 44, padR = 10, top = 22, bottom = 22, gap = 22, ped = !!c.thrA;
    const avail = H - top - bottom - gap * (ped ? 2 : 1), h1 = Math.round(avail * (ped ? 0.52 : 0.62)), hp = ped ? Math.round(avail * 0.16) : 0, h2 = avail - h1 - hp;
    const yP = top + h1 + gap, y2top = ped ? yP + hp + gap : top + h1 + gap;
    geo = { padL, padR };
    const X = (s) => padL + (s - x0) / (x1 - x0) * (W - padL - padR);
    const i0 = Math.max(0, Math.floor(x0 / c.ds)), i1 = Math.min(c.s.length - 1, Math.ceil(x1 / c.ds));
    let vmin = Infinity, vmax = -Infinity, dmax = 0.05;
    for (let i = i0; i <= i1; i++) {
      vmin = Math.min(vmin, c.vA[i], c.vB[i]);
      vmax = Math.max(vmax, c.vA[i], c.vB[i]);
    }
    const base = x0 > 0 ? c.delta[i0] : 0;
    for (let i = i0; i <= i1; i++) dmax = Math.max(dmax, Math.abs(c.delta[i] - base));
    vmin = Math.max(0, Math.floor((vmin - 10) / 20) * 20);
    vmax = Math.ceil((vmax + 10) / 20) * 20;
    const Y1 = (v) => top + h1 - (v - vmin) / (vmax - vmin) * h1, YP = (p) => yP + hp - p * hp;
    const y2c = y2top + h2 / 2, Y2 = (d) => y2c - (d - base) / dmax * (h2 / 2);
    cx.font = `500 11px ${col.lab}`;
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
      const x2 = X(s);
      cx.beginPath();
      cx.moveTo(x2, top);
      cx.lineTo(x2, H - bottom);
      cx.stroke();
      cx.fillText(s + " m", x2 + 3, H - 6);
    }
    cx.fillText("km/h", 4, top - 8);
    cx.fillText("\u0394 s", 4, y2top - 6);
    if (ped) cx.fillText("pedals", 4, yP - 6);
    for (const k of CMP.A.corners) {
      const x2 = X(k.apex);
      if (x2 < padL || x2 > W - padR) continue;
      cx.fillStyle = col.fg;
      cx.font = `600 11px ${col.lab}`;
      cx.fillText("T" + k.n, x2 - 7, top - 8);
      cx.strokeStyle = col.line;
      cx.setLineDash([3, 4]);
      cx.beginPath();
      cx.moveTo(x2, top);
      cx.lineTo(x2, top + h1);
      cx.stroke();
      cx.setLineDash([]);
    }
    cx.font = `500 11px ${col.lab}`;
    const line = (arr, color, w, Y, dash) => {
      if (!arr) return;
      cx.strokeStyle = color;
      cx.lineWidth = w;
      cx.lineJoin = "round";
      cx.setLineDash(dash || []);
      cx.beginPath();
      let on = false;
      for (let i = i0; i <= i1; i++) {
        if (arr[i] == null) {
          on = false;
          continue;
        }
        const x2 = X(c.s[i]), y = Y(arr[i]);
        on ? cx.lineTo(x2, y) : cx.moveTo(x2, y);
        on = true;
      }
      cx.stroke();
      cx.setLineDash([]);
    };
    line(c.vA, col.a, 2, Y1);
    line(c.vB, col.b, 2, Y1);
    if (ped) {
      cx.strokeStyle = col.line;
      cx.strokeRect(padL, yP, W - padL - padR, hp);
      line(c.thrA, col.a, 1.4, YP);
      line(c.thrB, col.b, 1.4, YP);
      line(c.brkA, col.a, 1.4, YP, [4, 3]);
      line(c.brkB, col.b, 1.4, YP, [4, 3]);
    }
    cx.strokeStyle = col.mut;
    cx.lineWidth = 1;
    cx.beginPath();
    cx.moveTo(padL, y2c);
    cx.lineTo(W - padR, y2c);
    cx.stroke();
    cx.fillStyle = col.mut;
    cx.fillText("+" + dmax.toFixed(2), 4, y2c - h2 / 2 + 10);
    cx.fillText("\u2212" + dmax.toFixed(2), 4, y2c + h2 / 2);
    for (const [sign, color] of [[1, col.b], [-1, col.a]]) {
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
    line(c.delta, col.fg, 1.6, Y2);
    const ro2 = $("#readout");
    if (st.hoverS != null && st.hoverS >= x0 && st.hoverS <= x1) {
      const i = Math.max(0, Math.min(c.s.length - 1, Math.round(st.hoverS / c.ds))), hx = X(c.s[i]);
      cx.strokeStyle = col.fg;
      cx.lineWidth = 1;
      cx.beginPath();
      cx.moveTo(hx, top);
      cx.lineTo(hx, H - bottom);
      cx.stroke();
      for (const [arr, color] of [[c.vA, col.a], [c.vB, col.b]]) {
        cx.fillStyle = color;
        cx.beginPath();
        cx.arc(hx, Y1(arr[i]), 4, 0, 7);
        cx.fill();
      }
      const pct = (v) => v == null ? "\u2014" : Math.round(v * 100) + "%";
      ro2.hidden = false;
      ro2.innerHTML = `<b>${r0(c.s[i])} m</b><span class="ra">A ${c.vA[i].toFixed(0)} km/h${ped ? ` \xB7 thr ${pct(c.thrA[i])}${c.brkA ? " \xB7 brk " + pct(c.brkA[i]) : ""}` : ""}</span><span class="rb">B ${c.vB[i].toFixed(0)} km/h${ped ? ` \xB7 thr ${pct(c.thrB[i])}${c.brkB ? " \xB7 brk " + pct(c.brkB[i]) : ""}` : ""}</span><span>\u0394 ${fmtDelta(c.delta[i])} s</span>${c.gapB[i] != null ? `<span>B gap ahead ${c.gapB[i].toFixed(2)} s</span>` : ""}`;
      const w = ro2.offsetWidth || 190, left = hx + 14 + w > W ? hx - w - 14 : hx + 14;
      ro2.style.left = left + "px";
      ro2.style.top = top + 6 + "px";
    } else ro2.hidden = true;
  }
  var mv;
  var mx;
  var MW = 0;
  var MH = 0;
  var mproj = null;
  function setupMap() {
    mv = $("#map");
    if (!mv) {
      mx = null;
      return;
    }
    mx = mv.getContext("2d");
    mv.onmousemove = (e) => {
      if (!mproj) return;
      const r = mv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      let best = -1, bd = 400;
      mproj.pts.forEach(([x2, y], i) => {
        const d = (x2 - px) ** 2 + (y - py) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      st.hoverS = best >= 0 ? CMP.c.s[best] : null;
      redraw();
    };
    mv.onmouseleave = () => {
      st.hoverS = null;
      redraw();
    };
    sizeMap();
  }
  function sizeMap() {
    if (!mv || !mx) return;
    const r = mv.parentElement.getBoundingClientRect();
    MW = r.width;
    MH = Math.max(220, Math.min(340, MW * 0.75));
    mv.style.height = MH + "px";
    mv.width = MW * dpr;
    mv.height = MH * dpr;
    drawMap();
  }
  function drawMap() {
    if (!mx || !MW || !CMP?.c.lat) return;
    const { c } = CMP, col = colors(), lat0 = c.lat[0] * Math.PI / 180;
    const xs = c.lon.map((v) => v * 111320 * Math.cos(lat0)), ys = c.lat.map((v) => v * 111320);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys), pad = 22;
    const k = Math.min((MW - 2 * pad) / (maxX - minX || 1), (MH - 2 * pad) / (maxY - minY || 1));
    const ox = (MW - (maxX - minX) * k) / 2, oy = (MH - (maxY - minY) * k) / 2;
    const pts = xs.map((x2, i) => [ox + (x2 - minX) * k, MH - (oy + (ys[i] - minY) * k)]);
    mproj = { pts };
    mx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mx.clearRect(0, 0, MW, MH);
    mx.lineCap = "round";
    mx.lineJoin = "round";
    mx.strokeStyle = col.line;
    mx.lineWidth = 11;
    mx.beginPath();
    pts.forEach(([x2, y], i) => i ? mx.lineTo(x2, y) : mx.moveTo(x2, y));
    mx.closePath();
    mx.stroke();
    const w = 6, n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const d = c.delta[Math.min(n - 1, i + w)] - c.delta[Math.max(0, i - w)];
      mx.strokeStyle = Math.abs(d) < 3e-3 ? col.mut : d > 0 ? col.a : col.b;
      mx.globalAlpha = Math.abs(d) < 3e-3 ? 0.45 : 1;
      mx.lineWidth = 5;
      mx.beginPath();
      mx.moveTo(pts[i][0], pts[i][1]);
      mx.lineTo(pts[i + 1][0], pts[i + 1][1]);
      mx.stroke();
    }
    mx.globalAlpha = 1;
    mx.fillStyle = col.fg;
    mx.fillRect(pts[0][0] - 2, pts[0][1] - 8, 4, 16);
    mx.font = `600 11px ${col.lab}`;
    for (const k2 of CMP.A.corners) {
      const i = Math.min(n - 1, Math.round(k2.apex / c.ds)), [x2, y] = pts[i], j = Math.min(n - 1, i + 3), nx = -(pts[j][1] - y), ny = pts[j][0] - x2, l = Math.hypot(nx, ny) || 1;
      mx.fillStyle = col.fg;
      mx.fillText("T" + k2.n, x2 + nx / l * 14 - 7, y + ny / l * 14 + 4);
    }
    if (st.hoverS != null) {
      const i = Math.max(0, Math.min(n - 1, Math.round(st.hoverS / c.ds)));
      mx.fillStyle = col.card;
      mx.strokeStyle = col.fg;
      mx.lineWidth = 2.5;
      mx.beginPath();
      mx.arc(pts[i][0], pts[i][1], 6, 0, 7);
      mx.fill();
      mx.stroke();
    }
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
    if (act === "template") return downloadTemplate();
    if (act === "tour") return st.sessions.length ? tour(0) : toast("Load the demo sessions first \u2014 the tour walks through a real debrief.");
    if (act === "edit") return editDialog(id);
    if (act === "del") {
      const m = st.sessions.find((x2) => x2.id === id);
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
    if (act === "jira-fix") {
      const d = b.dataset;
      st.ref = { id: d.ref, lap: +d.rlap || null };
      st.cmp = { id: d.sid, lap: +d.lap || null };
      const fix = (s) => s.lap && st.cache[s.id]?.an.some((a) => a.n === s.lap) ? s : { id: s.id, lap: st.cache[s.id].stats.best };
      st.ref = fix(st.ref);
      st.cmp = fix(st.cmp);
      render();
      return jiraDialog(+d.c);
    }
    if (act === "publish") return publishDialog();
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
  function templateCSV() {
    return sessionToCSV(demoSessions()[0].laps.slice(1, 2));
  }
  function downloadTemplate() {
    try {
      const url = URL.createObjectURL(new Blob([templateCSV()], { type: "text/csv" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "race-debrief-template.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
      toast("Template downloaded: one demo lap with every supported column.");
    } catch {
      toast('Download blocked here \u2014 open Import CSV and use "Fill with sample data".', true);
    }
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
    <p class="muted">Required columns: <code>time_s</code> and <code>speed_kmh</code> (m/s, mph and headers with units like <code>Speed (m/s)</code> work too). Optional: <code>lap</code>, <code>gap_ahead_s</code> (traffic), <code>throttle</code> and <code>brake</code> (pedal traces), <code>lat</code> and <code>lon</code> (track map).</p>
    <details class="help"><summary>Where do I get a CSV?</summary><ul>
      <li><b>Phone lap-timer apps</b> with GPS usually export a session as CSV with time, speed and position.</li>
      <li><b>Data loggers</b> (for example AiM or MoTeC software): export the channels time, speed and, if you have them, throttle, brake and GPS to CSV.</li>
      <li><b>Racing sims</b>: most telemetry tools for sims can export a lap to CSV.</li>
      <li>One lap or a whole session both work. Without a <code>lap</code> column, a restart of the clock starts a new lap.</li></ul></details>
    <div class="row2">${field("i-name", "Session name", "", "text", 'required placeholder="FP1 \xB7 Driver A"')}${field("i-driver", "Driver", "")}</div>
    <div class="row2">${field("i-track", "Track", st.sessions[0]?.track || "")}${field("i-date", "Date and time", localNow(), "datetime-local")}</div>
    <label class="f"><span>CSV file</span><input id="i-file" type="file" accept=".csv,.txt,text/csv"></label>
    <label class="f"><span>\u2026or paste the data</span><textarea id="i-text" rows="6" spellcheck="false" placeholder="time_s, speed_kmh, lap&#10;0.0, 212.4, 1&#10;0.1, 214.0, 1"></textarea></label>
    <div class="row-btns"><button type="button" data-act="template">Download CSV template</button><button type="button" id="i-sample">Fill with sample data</button></div>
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
        const ch = ["gap", "thr", "brk", "lat"].filter((k) => p.has[k]).map((k) => ({ gap: "gap ahead", thr: "throttle", brk: "brake", lat: "GPS" })[k]);
        parsed = laps;
        $("#i-save").disabled = false;
        $("#i-prev").className = "prev ok";
        $("#i-prev").textContent = `${laps.length} lap${laps.length === 1 ? "" : "s"} found: ${an.map((a) => fmtLap(a.T) + (stt.valid.includes(a.n) ? "" : " (out/in)")).join(", ")} \xB7 ${an[0].corners.length} braking zones on lap ${an[0].n}${ch.length ? " \xB7 extra channels: " + ch.join(", ") : ""}.`;
      } catch (err) {
        $("#i-prev").className = "prev bad";
        $("#i-prev").textContent = err.message;
      }
    };
    $("#i-text").oninput = prev;
    $("#i-sample").onclick = () => {
      $("#i-text").value = templateCSV();
      if (!$("#i-name").value) $("#i-name").value = "Sample lap";
      prev();
    };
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
      const meta = await api.saveSession({ meta: { name, driver: $("#i-driver").value.trim(), track: $("#i-track").value.trim(), date: $("#i-date").value, conditions: {}, notes: "", issue: "", findings: [] }, laps: parsed });
      d.close();
      st.cmp = { id: meta.id, lap: null };
      await refresh();
      toast(`Saved "${name}". Add weather and notes with Edit.`);
    });
  }
  function editDialog(id) {
    const m = st.sessions.find((x2) => x2.id === id);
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
      <div class="row3">${field("e-ttemp", "Track temp, \xB0C", c.trackTemp ?? "", "number", 'step="0.5"')}<label class="f"><span>Surface</span><select id="e-surf">${["", "dry", "damp", "wet"].map((x2) => `<option ${x2 === (c.surface || "") ? "selected" : ""} value="${x2}">${x2 || "\u2014"}</option>`).join("")}</select></label>${field("e-tyre", "Tyres", c.tyre)}</div>
      ${field("e-setup", "Setup", c.setup, "text", 'placeholder="e.g. rear wing +1, brake bias 56%"')}
    </fieldset>
    <div class="row2">${field("e-issue", "Change applied in this session (Jira key)", m.issue, "text", 'placeholder="e.g. RACE-12"')}<span></span></div>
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
      d.close();
      await refresh();
      toast("Session updated.");
    });
  }
  async function jiraDialog(cornerN) {
    const { c, SA, SB, A, B: B2 } = CMP, f = c.corners.find((x2) => x2.n === cornerN);
    const summary = `T${f.n}: ${SB.meta.driver || "B"} loses ${f.loss.toFixed(2)} s vs ${SA.meta.driver || "A"}` + (f.causes[0] ? ` \u2014 ${f.causes[0]}` : "");
    const link = await pageLink();
    const lines = [
      `Found by Race Debrief comparing ${SB.meta.name} lap ${B2.n} (${fmtLap(B2.T)}) with reference ${SA.meta.name} lap ${A.n} (${fmtLap(A.T)}).`,
      "",
      `Corner T${f.n}: B loses ${f.loss.toFixed(3)} s (entry ${f.lossEntry.toFixed(3)} s, exit ${f.lossExit.toFixed(3)} s).`,
      ...f.causes.map((x2) => "- " + x2),
      `- brake point A ${r0(f.brakeA)} m, B ${r0(f.brakeB)} m; apex A ${r0(f.apexA)} km/h, B ${r0(f.apexB)} km/h`,
      "",
      ...(() => {
        const n = contextList(SA, SB, A, B2);
        return n.length ? ["Context (correlation, not proof):", ...n.map((x2) => "- " + x2)] : [];
      })(),
      "",
      "Race Debrief will re-check this corner after the next session of the same driver on this track.",
      ...link ? ["", "Debrief page: " + link] : []
    ];
    openDlg(`<form method="dialog" class="dlg"><h2>Create Jira task</h2>
    <label class="f"><span>Project</span><select id="j-proj"><option>Loading\u2026</option></select></label>
    ${field("j-sum", "Summary", summary)}
    <label class="f"><span>Description</span><textarea id="j-desc" rows="9">${esc(lines.join("\n"))}</textarea></label>
    ${inForge ? "" : '<p class="warn">Preview: in this standalone page no Jira issue is created. The finding is still tracked under a preview key so you can see fix tracking work.</p>'}
    <p id="j-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="j-go">Create task</button></div></form>`);
    guard(async () => {
      const ps = await jiraProjects();
      let last = "";
      try {
        last = localStorage.getItem(PROJ_KEY) || "";
      } catch {
      }
      $("#j-proj").innerHTML = ps.map((p) => `<option value="${esc(p.key)}" ${p.key === last ? "selected" : ""}>${esc(p.name)} (${esc(p.key)})</option>`).join("") || '<option value="">No projects</option>';
    });
    $("#j-go").onclick = () => guard(async () => {
      const key = $("#j-proj").value;
      if (!key) throw new Error("Pick a Jira project.");
      try {
        localStorage.setItem(PROJ_KEY, key);
      } catch {
      }
      $("#j-go").disabled = true;
      const res = await createJiraIssue({ projectKey: key, summary: $("#j-sum").value.trim(), lines: $("#j-desc").value.split("\n") });
      const issueKey = res.preview ? `${key}-P${Math.floor(Math.random() * 900 + 100)}` : res.key;
      const finding = { key: issueKey, corner: f.n, loss: +f.loss.toFixed(3), refId: SA.meta.id, refLap: A.n, lap: B2.n, created: localNow() };
      const old = SB.meta.findings || [], i = old.findIndex((x2) => !x2.key && x2.corner === f.n && x2.refId === SA.meta.id);
      const findings = i < 0 ? [...old, finding] : old.map((x2, j) => j === i ? { ...x2, key: issueKey } : x2);
      await api.updateMeta(SB.meta.id, { findings });
      $("#j-msg").className = "prev ok";
      $("#j-msg").innerHTML = res.preview ? `Preview: tracked as <b>${esc(issueKey)}</b> (no Jira issue is created outside Atlassian).` : `Created <b>${esc(issueKey)}</b> and added it to fix tracking. <button type="button" class="link" id="j-open">Open in Jira</button>`;
      $("#j-open")?.addEventListener("click", () => openIssue(issueKey));
      await refresh();
    });
  }
  async function publishDialog() {
    const { c, SA, SB, A, B: B2 } = CMP, when = (/* @__PURE__ */ new Date()).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const fixes = FIXES.filter((f) => f.found.id === SB.meta.id || f.after?.id === SB.meta.id);
    const storage = debriefStorage(SA.meta, A, SB.meta, B2, c, { when, fixes });
    openDlg(`<form method="dialog" class="dlg wide"><h2>Publish debrief to Confluence</h2>
    <p class="muted">Creates a child page of this page with the debrief as normal Confluence content \u2014 searchable, commentable, and readable by Rovo and by AI tools connected to Confluence.</p>
    ${field("p-title", "Page title", `Debrief \u2014 ${SB.meta.name} lap ${B2.n} vs ${SA.meta.name} lap ${A.n} (${when})`)}
    <div class="pagepreview">${storage}</div>
    ${inForge ? "" : '<p class="warn">Preview: publishing works inside Confluence. Here you see exactly what the page will contain.</p>'}
    <p id="p-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="p-go" ${inForge ? "" : "disabled"}>Publish page</button></div></form>`);
    $("#p-go").onclick = () => guard(async () => {
      $("#p-go").disabled = true;
      const r = await publishPage({ title: $("#p-title").value.trim(), storage });
      $("#p-msg").className = "prev ok";
      $("#p-msg").innerHTML = 'Page published. <button type="button" class="link" id="p-open">Open it</button>';
      $("#p-open").onclick = () => openUrl(r.url);
    });
  }
  var STEPS = [
    ["#libcard", "Session library", "Every run your team imports lives here, with weather, tyres, setup, notes and the extra channels it has. The library is shared by the whole space and by the Rovo agent."],
    ["#compare .cmpbar", "Pick two laps", "A is the reference, B is the lap you examine. Out- and in-laps are marked automatically (107 % rule), laps in traffic too."],
    ["#chartcard", "Where the time goes", "Speed of both laps along the track, throttle and brake, and the time delta. Where the bottom line climbs, B is losing time. Grey shading means B was within 1 s of a car ahead. Hover to read values."],
    ["#mapcard", "Track map", "Drawn from GPS and coloured by who is faster on each stretch. It follows your mouse together with the chart."],
    ["#debrief", "The debrief", "Corners where B loses time, largest first, with the likely reason: braking too early, slower apex, late on the throttle, dirty air. One click turns a finding into a Jira task, another publishes the debrief as a Confluence page."],
    ["#fixcard", "Did the fix work?", "Every finding that became a Jira task is re-checked after the same driver's next session on this track: fixed, improved, no change or worse \u2014 with the conditions that changed, so nobody fools themselves."],
    [".bar [data-act=import]", "Your turn", "Import your own CSV. Only time and speed are required; there is a template inside. Press ? any time to see this tour again."]
  ];
  function tour(i) {
    const el = $("#tour");
    const steps = STEPS.filter((s) => document.querySelector(s[0]));
    if (i >= steps.length || i < 0) {
      el.hidden = true;
      el.innerHTML = "";
      try {
        localStorage.setItem(TOUR_KEY, "1");
      } catch {
      }
      return;
    }
    const [sel, title, text] = steps[i], target = document.querySelector(sel);
    target.scrollIntoView({ block: "center", behavior: "instant" });
    const r = target.getBoundingClientRect(), pad = 6;
    el.hidden = false;
    el.innerHTML = `<div class="hole" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + 2 * pad}px;height:${r.height + 2 * pad}px"></div>
    <div class="tip" role="dialog" aria-label="${esc(title)}"><span class="step">${i + 1} / ${steps.length}</span><h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="dacts"><button type="button" id="t-skip" class="ghost">Skip tour</button>${i ? '<button type="button" id="t-back">Back</button>' : ""}<button type="button" class="pri" id="t-next">${i === steps.length - 1 ? "Finish" : "Next"}</button></div></div>`;
    const tip = el.querySelector(".tip"), th = tip.offsetHeight, tw = tip.offsetWidth;
    let top = r.bottom + 14;
    if (top + th > innerHeight - 10) top = r.top - th - 14;
    if (top < 10) top = Math.max(10, innerHeight - th - 10);
    tip.style.top = top + "px";
    tip.style.left = Math.max(10, Math.min(innerWidth - tw - 10, r.left)) + "px";
    $("#t-next").onclick = () => tour(i + 1);
    $("#t-skip").onclick = () => tour(-1);
    if ($("#t-back")) $("#t-back").onclick = () => tour(i - 1);
    $("#t-next").focus();
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#tour").hidden) tour(-1);
  });
  shell();
  guard(refresh);
})();
