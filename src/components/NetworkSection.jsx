import { useMemo, useState } from "react";
import { FEATURED_NETWORKS, MAINNET_NETWORKS, NETWORK_RPC_OPTIONS, TESTNET_NETWORKS } from "../data/networks.js";
import { copyTextSafely } from "../utils/clipboard.js";
import { useLocalState } from "../hooks/useLocalState.js";
import { Copy, Globe2, Plus, Trash2 } from "./icons.jsx";

function RpcManager() {
  const [customNetworks, setCustomNetworks] = useLocalState("anx_custom_networks_v1", []);
  const [selectedName, setSelectedName] = useState("Ethereum");
  const [rpcType, setRpcType] = useState("mainnet");
  const [showAdd, setShowAdd] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customMainnet, setCustomMainnet] = useState("");
  const [customTestnet, setCustomTestnet] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const allNetworks = useMemo(
    () => [
      ...FEATURED_NETWORKS.map((item) => ({ ...item, isCustom: false })),
      ...customNetworks.map((item) => ({ ...item, Icon: Globe2, isCustom: true })),
    ],
    [customNetworks]
  );

  const selectedNetwork = allNetworks.find((item) => item.name === selectedName) || allNetworks[0];
  const selectedRpc = selectedNetwork?.rpc || NETWORK_RPC_OPTIONS[selectedNetwork?.name] || { mainnet: "", testnet: "" };
  const SelectedIcon = selectedNetwork?.Icon || Globe2;
  const customLimitReached = customNetworks.length >= 5;

  function addCustomNetwork() {
    const name = customName.trim();
    if (!name) {
      alert("Nama jaringan wajib diisi.");
      return;
    }
    if (customLimitReached) {
      alert("Maksimal 5 jaringan custom.");
      return;
    }
    if (allNetworks.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
      alert("Nama jaringan sudah ada.");
      return;
    }

    setCustomNetworks((previous) =>
      [
        ...previous,
        {
          name,
          rpc: {
            mainnet: customMainnet.trim() || "RPC mainnet belum diisi",
            testnet: customTestnet.trim() || "RPC testnet belum diisi",
          },
        },
      ].slice(0, 5)
    );
    setSelectedName(name);
    setRpcType("mainnet");
    setCustomName("");
    setCustomMainnet("");
    setCustomTestnet("");
    setShowAdd(false);
  }

  function deleteSelectedCustom() {
    if (!selectedNetwork?.isCustom) return;
    setCustomNetworks((previous) => previous.filter((item) => item.name !== selectedName));
    setSelectedName("Ethereum");
    setRpcType("mainnet");
  }

  async function copyRpc() {
    const rpc = selectedRpc[rpcType] || "";
    const result = await copyTextSafely(rpc);
    setCopyStatus(result.ok ? "RPC copied" : "Clipboard blocked. Select RPC manually.");
    window.setTimeout(() => setCopyStatus(""), 2200);
  }

  return (
    <div className="network-rpc-card rpc-panel premium-card group relative overflow-hidden p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="network-active-icon icon-shell icon-motion-orbit flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-slate-950">
            <SelectedIcon className="relative z-10 h-7 w-7" />
          </div>
          <div className="min-w-0">
            <h3 className="network-rpc-title text-xl font-black tracking-tight text-slate-950 dark:text-white">RPC Network</h3>
            <p className="network-rpc-copy text-xs font-semibold text-slate-500 dark:text-slate-400">Mainnet and testnet in one panel.</p>
          </div>
        </div>
        <span className="rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 text-xs font-black text-blue-700 shadow-sm dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
          {customNetworks.length}/5
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <select
          value={selectedName}
          onChange={(event) => setSelectedName(event.target.value)}
          className="input-control rounded-2xl px-4 py-3 text-sm font-black outline-none"
        >
          {allNetworks.map((network) => (
            <option key={network.name} value={network.name}>{network.name}</option>
          ))}
        </select>

        <div className="flex rounded-2xl border border-slate-200/70 bg-white/70 p-1 dark:border-white/10 dark:bg-white/10">
          {["mainnet", "testnet"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setRpcType(type)}
              className={`rounded-xl px-4 py-2 text-xs font-black capitalize transition ${
                rpcType === type
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white"
                  : "text-slate-600 hover:bg-white/80 dark:text-slate-300 dark:hover:bg-slate-800/80"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-950/55">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="min-w-0 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {selectedName} {rpcType} RPC
          </span>
          <button
            type="button"
            onClick={copyRpc}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-4 py-2 text-xs font-black text-white"
          >
            <Copy className="icon-motion-copy h-3.5 w-3.5" />
            Copy
          </button>
        </div>
        <div className="max-h-24 overflow-auto break-all rounded-2xl bg-slate-950 p-3 font-mono text-[11px] font-bold leading-5 text-cyan-200">
          {selectedRpc[rpcType] || "RPC belum tersedia"}
        </div>
        {copyStatus && (
          <div className="mt-3 rounded-xl border border-blue-200/70 bg-blue-50/80 px-3 py-2 text-xs font-black text-blue-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
            {copyStatus}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowAdd((value) => !value)}
          disabled={customLimitReached && !showAdd}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-200/80 bg-blue-50/80 px-3 py-2 text-xs font-black text-blue-700 disabled:opacity-50 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200"
        >
          <Plus className="icon-motion-plus h-3.5 w-3.5" /> Tambah Network
        </button>
        {selectedNetwork?.isCustom && (
          <button
            type="button"
            onClick={deleteSelectedCustom}
            className="inline-flex items-center gap-2 rounded-xl bg-red-100 px-3 py-2 text-xs font-black text-red-700 dark:bg-red-500/15 dark:text-red-200"
          >
            <Trash2 className="icon-motion-trash h-3.5 w-3.5" /> Hapus
          </button>
        )}
      </div>

      {showAdd && (
        <div className="mt-4 grid gap-2 rounded-2xl border border-slate-200/70 bg-white/70 p-3 dark:border-white/10 dark:bg-white/10">
          <input value={customName} onChange={(event) => setCustomName(event.target.value)} placeholder="Nama jaringan" className="input-control rounded-xl px-3 py-2 text-sm font-bold outline-none" />
          <input value={customMainnet} onChange={(event) => setCustomMainnet(event.target.value)} placeholder="RPC mainnet" className="input-control rounded-xl px-3 py-2 text-sm font-bold outline-none" />
          <input value={customTestnet} onChange={(event) => setCustomTestnet(event.target.value)} placeholder="RPC testnet" className="input-control rounded-xl px-3 py-2 text-sm font-bold outline-none" />
          <button type="button" onClick={addCustomNetwork} className="rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-black text-white">
            Simpan Network
          </button>
        </div>
      )}
    </div>
  );
}

export default function NetworkSection({ t }) {
  return (
    <section id="networks" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="premium-panel rounded-[2.2rem] p-6 lg:p-10">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.08fr]">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-cyan-200/70 bg-cyan-50/80 px-4 py-2 text-sm font-black text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-400/10 dark:text-cyan-100">
              {t.networkList}
            </p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{t.ecosystem}</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{t.ecosystemDesc}</p>
            <p className="mt-4 rounded-2xl border border-blue-100/80 bg-white/70 p-4 text-sm font-semibold text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
              {t.dataSafe}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {FEATURED_NETWORKS.map(({ name, Icon }) => (
                <div key={name} className="network-mini-card network-brand-tile group rounded-2xl border border-slate-200/70 bg-white/70 p-3 text-center text-xs font-black text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-100">
                  <Icon className="network-mini-icon mx-auto mb-2 h-6 w-6" />
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div>
            <RpcManager />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="network-summary-card rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10">
                <div className="network-summary-title text-sm font-black text-slate-900 dark:text-white">Mainnet</div>
                <p className="network-summary-copy mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{MAINNET_NETWORKS.slice(0, 16).join(", ")}...</p>
              </div>
              <div className="network-summary-card rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10">
                <div className="network-summary-title text-sm font-black text-slate-900 dark:text-white">Testnet</div>
                <p className="network-summary-copy mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{TESTNET_NETWORKS.slice(0, 16).join(", ")}...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
