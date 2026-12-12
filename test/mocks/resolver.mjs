export default class R { constructor() { this.d = {}; } define(k, f) { this.d[k] = f; } getDefinitions() { return this.d; } }
