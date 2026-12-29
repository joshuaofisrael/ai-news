const MILLION = 1_000_000;
const MONTH_DAYS = 30;
const YEAR_DAYS = 365;

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function rate(model, key, long) {
  if (long && model[`long${key[0].toUpperCase()}${key.slice(1)}`] != null) {
    return model[`long${key[0].toUpperCase()}${key.slice(1)}`];
  }
  return model[key];
}

export function promptTokens(workload) {
  return num(workload.uncachedInput) + num(workload.cacheRead) + num(workload.cacheWrite);
}

export function usesLongContext(model, workload) {
  const threshold = model.longContextInputThreshold;
  if (!threshold) return false;
  return promptTokens(workload) > threshold;
}

export function costForRequest(model, workload) {
  const long = usesLongContext(model, workload);
  const batch = workload.batch ? model.batchMultiplier || 1 : 1;
  const uncached = num(workload.uncachedInput);
  const cacheRead = num(workload.cacheRead);
  const cacheWrite = num(workload.cacheWrite);
  const output = num(workload.output);
  const life = workload.cacheLife === "long" ? "long" : "short";

  const inputRate = rate(model, "input", long);
  const outputRate = rate(model, "output", long);
  const cacheReadRate = model.cacheRead == null ? inputRate : rate(model, "cacheRead", long);
  let writeRate = inputRate;
  if (model.cacheWriteIsSeparate) {
    writeRate = life === "long" ? rate(model, "cacheWriteLong", long) : rate(model, "cacheWriteShort", long);
  }

  const inputCost = (uncached / MILLION) * inputRate;
  const readCost = (cacheRead / MILLION) * cacheReadRate;
  const writeCost = (cacheWrite / MILLION) * writeRate;
  const outputCost = (output / MILLION) * outputRate;
  const tokenCost = (inputCost + readCost + writeCost + outputCost) * batch;

  return {
    long,
    batch: Boolean(workload.batch),
    inputRate,
    outputRate,
    cacheReadRate,
    writeRate,
    tokenCost,
  };
}

export function storageCostPerDay(model, workload) {
  const perHour = model.cacheStoragePerMillionHour || 0;
  if (!perHour) return 0;
  const tokens = num(workload.cacheWrite) || num(workload.cacheRead);
  const hours = num(workload.storageHours);
  return (tokens / MILLION) * perHour * hours;
}

export function costForWorkload(model, workload) {
  const request = costForRequest(model, workload);
  const requests = num(workload.requestsPerDay);
  const dailyTokens = request.tokenCost * requests;
  const dailyStorage = storageCostPerDay(model, workload);
  const daily = dailyTokens + dailyStorage;
  return {
    ...request,
    dailyTokens,
    dailyStorage,
    daily,
    monthly: daily * MONTH_DAYS,
    annual: daily * YEAR_DAYS,
  };
}

export function millionTokenCost(model) {
  return model.input + model.output;
}

export function parseQuery(search) {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const cacheLife = params.get("life") === "long" ? "long" : "short";
  return {
    uncachedInput: num(params.get("in") ?? 2000),
    output: num(params.get("out") ?? 400),
    cacheRead: num(params.get("cr") ?? 0),
    cacheWrite: num(params.get("cw") ?? 0),
    requestsPerDay: num(params.get("rpd") ?? 1000),
    storageHours: num(params.get("hrs") ?? 0),
    cacheLife,
    batch: params.get("batch") === "1",
    claudeTokens: params.get("tok") === "claude",
  };
}

export function toQuery(workload) {
  const params = new URLSearchParams();
  params.set("in", String(num(workload.uncachedInput)));
  params.set("out", String(num(workload.output)));
  params.set("cr", String(num(workload.cacheRead)));
  params.set("cw", String(num(workload.cacheWrite)));
  params.set("rpd", String(num(workload.requestsPerDay)));
  params.set("hrs", String(num(workload.storageHours)));
  params.set("life", workload.cacheLife === "long" ? "long" : "short");
  if (workload.batch) params.set("batch", "1");
  if (workload.claudeTokens) params.set("tok", "claude");
  return params.toString();
}

export function applyTokenizer(model, workload) {
  if (!workload.claudeTokens || model.provider !== "anthropic") return workload;
  const scale = 1.3;
  return {
    ...workload,
    uncachedInput: num(workload.uncachedInput) * scale,
    output: num(workload.output) * scale,
    cacheRead: num(workload.cacheRead) * scale,
    cacheWrite: num(workload.cacheWrite) * scale,
  };
}
