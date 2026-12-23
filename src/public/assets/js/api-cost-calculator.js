(function () {
  const MILLION = 1000000;
  const MONTH_DAYS = 30;
  const YEAR_DAYS = 365;

  function num(value) {
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function rate(model, key, long) {
    const longKey = "long" + key.charAt(0).toUpperCase() + key.slice(1);
    if (long && model[longKey] != null) return model[longKey];
    return model[key];
  }

  function promptTokens(workload) {
    return num(workload.uncachedInput) + num(workload.cacheRead) + num(workload.cacheWrite);
  }

  function usesLongContext(model, workload) {
    if (!model.longContextInputThreshold) return false;
    return promptTokens(workload) > model.longContextInputThreshold;
  }

  function costForRequest(model, workload) {
    const long = usesLongContext(model, workload);
    const batch = workload.batch ? model.batchMultiplier || 1 : 1;
    const life = workload.cacheLife === "long" ? "long" : "short";
    const inputRate = rate(model, "input", long);
    const outputRate = rate(model, "output", long);
    const cacheReadRate = model.cacheRead == null ? inputRate : rate(model, "cacheRead", long);
    let writeRate = inputRate;
    if (model.cacheWriteIsSeparate) {
      writeRate = life === "long" ? rate(model, "cacheWriteLong", long) : rate(model, "cacheWriteShort", long);
    }
    const tokenCost =
      ((num(workload.uncachedInput) / MILLION) * inputRate +
        (num(workload.cacheRead) / MILLION) * cacheReadRate +
        (num(workload.cacheWrite) / MILLION) * writeRate +
        (num(workload.output) / MILLION) * outputRate) *
      batch;
    return { long: long, tokenCost: tokenCost };
  }

  function storageCostPerDay(model, workload) {
    const perHour = model.cacheStoragePerMillionHour || 0;
    if (!perHour) return 0;
    const tokens = num(workload.cacheWrite) || num(workload.cacheRead);
    return (tokens / MILLION) * perHour * num(workload.storageHours);
  }

  function applyTokenizer(model, workload) {
    if (!workload.claudeTokens || model.provider !== "anthropic") return workload;
    return {
      uncachedInput: num(workload.uncachedInput) * 1.3,
      output: num(workload.output) * 1.3,
      cacheRead: num(workload.cacheRead) * 1.3,
      cacheWrite: num(workload.cacheWrite) * 1.3,
      requestsPerDay: workload.requestsPerDay,
      storageHours: workload.storageHours,
      cacheLife: workload.cacheLife,
      batch: workload.batch,
      claudeTokens: workload.claudeTokens,
    };
  }

  function costForWorkload(model, workload) {
    const adjusted = applyTokenizer(model, workload);
    const request = costForRequest(model, adjusted);
    const dailyTokens = request.tokenCost * num(adjusted.requestsPerDay);
    const dailyStorage = storageCostPerDay(model, adjusted);
    const daily = dailyTokens + dailyStorage;
    return {
      long: request.long,
      daily: daily,
      monthly: daily * MONTH_DAYS,
      annual: daily * YEAR_DAYS,
      dailyStorage: dailyStorage,
    };
  }

  function parseQuery(search) {
    const params = new URLSearchParams(search.charAt(0) === "?" ? search.slice(1) : search);
    return {
      uncachedInput: num(params.get("in") != null ? params.get("in") : 2000),
      output: num(params.get("out") != null ? params.get("out") : 400),
      cacheRead: num(params.get("cr") != null ? params.get("cr") : 0),
      cacheWrite: num(params.get("cw") != null ? params.get("cw") : 0),
      requestsPerDay: num(params.get("rpd") != null ? params.get("rpd") : 1000),
      storageHours: num(params.get("hrs") != null ? params.get("hrs") : 0),
      cacheLife: params.get("life") === "long" ? "long" : "short",
      batch: params.get("batch") === "1",
      claudeTokens: params.get("tok") === "claude",
    };
  }

  function toQuery(workload) {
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

  function money(value) {
    if (!Number.isFinite(value)) return "—";
    if (value === 0) return "$0.00";
    if (value < 0.01) return "$" + value.toFixed(4);
    if (value < 1) return "$" + value.toFixed(3);
    return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function field(form, id) {
    return form.querySelector("#" + id);
  }

  function readForm(form) {
    return {
      uncachedInput: num(field(form, "uncachedInput").value),
      output: num(field(form, "output").value),
      cacheRead: num(field(form, "cacheRead").value),
      cacheWrite: num(field(form, "cacheWrite").value),
      requestsPerDay: num(field(form, "requestsPerDay").value),
      storageHours: num(field(form, "storageHours").value),
      cacheLife: field(form, "cacheLife").value === "long" ? "long" : "short",
      batch: field(form, "batch").checked,
      claudeTokens: field(form, "claudeTokens").checked,
    };
  }

  function writeForm(form, workload) {
    field(form, "uncachedInput").value = String(workload.uncachedInput);
    field(form, "output").value = String(workload.output);
    field(form, "cacheRead").value = String(workload.cacheRead);
    field(form, "cacheWrite").value = String(workload.cacheWrite);
    field(form, "requestsPerDay").value = String(workload.requestsPerDay);
    field(form, "storageHours").value = String(workload.storageHours);
    field(form, "cacheLife").value = workload.cacheLife;
    field(form, "batch").checked = workload.batch;
    field(form, "claudeTokens").checked = workload.claudeTokens;
  }

  function render(models, workload) {
    const body = document.getElementById("cost-results-body");
    if (!body) return;
    body.replaceChildren();
    models.forEach(function (model) {
      const cost = costForWorkload(model, workload);
      const row = document.createElement("tr");
      const name = document.createElement("th");
      name.scope = "row";
      name.textContent = model.name;
      const notes = [];
      if (cost.long) notes.push("Long-context rates applied");
      if (workload.batch) notes.push("Batch discount applied");
      if (cost.dailyStorage) notes.push("Includes cache storage");
      if (workload.claudeTokens && model.provider === "anthropic") {
        notes.push("Token counts scaled by Anthropic’s ~30% tokenizer note");
      }
      if (model.cacheNote) notes.push(model.cacheNote);
      const cells = [
        model.providerLabel,
        money(cost.daily),
        money(cost.monthly),
        money(cost.annual),
        notes.join(". ") || "Standard short-context rates",
      ];
      row.appendChild(name);
      cells.forEach(function (text) {
        const cell = document.createElement("td");
        cell.textContent = text;
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
  }

  function boot() {
    const form = document.getElementById("cost-form");
    const dataNode = document.getElementById("api-pricing-data");
    if (!form || !dataNode) return;
    const payload = JSON.parse(dataNode.textContent);
    const models = payload.models || [];
    const share = document.getElementById("cost-share");
    const status = document.getElementById("cost-share-status");

    function sync(updateUrl) {
      const workload = readForm(form);
      render(models, workload);
      if (updateUrl) {
        const query = toQuery(workload);
        const next = window.location.pathname + "?" + query;
        window.history.replaceState(null, "", next);
      }
    }

    writeForm(form, parseQuery(window.location.search));
    sync(false);

    form.addEventListener("input", function () {
      sync(true);
    });
    form.addEventListener("change", function () {
      sync(true);
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      sync(true);
    });

    if (share) {
      share.addEventListener("click", function () {
        const workload = readForm(form);
        const url = window.location.origin + window.location.pathname + "?" + toQuery(workload);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(
            function () {
              if (status) status.textContent = "Permalink copied.";
            },
            function () {
              if (status) status.textContent = url;
            },
          );
        } else if (status) {
          status.textContent = url;
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
