
import { useMemo, useState } from "react";
import {
  Search,
  Copy,
  Check,
  FileJson,
  Code2,
  Info,
  Route,
  ChevronLeft,
} from "lucide-react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { apiData } from "../data/data";
import type { ApiDocumentationItem } from "../data/data";

const methodColors: Record<string, string> = {
  GET: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  POST: "bg-green-500/15 text-green-400 border-green-500/20",
  PUT: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  PATCH: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  DELETE: "bg-red-500/15 text-red-400 border-red-500/20",
};

function JsonViewer({
  data,
  title,
}: {
  data: unknown;
  title: string;
}) {
  const [copied, setCopied] = useState(false);

  const json = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="overflow-hidden rounded-xl font-sans border border-white/10 bg-[#111318]">

      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">

        <div className="flex items-center gap-2 text-sm font-semibold text-gray-200">
          <FileJson size={17} className="text-blue-400" />
          {title}
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy JSON"}
        </button>

      </div>

      {data === null || data === undefined ? (
        <div className="p-8 text-center text-sm text-gray-500">
          No JSON data available.
        </div>
      ) : (
        <SyntaxHighlighter
          language="json"
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: "24px",
            background: "transparent",
            fontSize: "13px",
            lineHeight: "1.9",
          }}
          showLineNumbers
          wrapLongLines
        >
          {json}
        </SyntaxHighlighter>
      )}

    </section>
  );
}

function ApiDetails({ api }: { api: ApiDocumentationItem }) {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <div className="mb-3 flex items-center gap-3">

          <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-gray-400">
            API DOCUMENTATION
          </span>

          <span className="text-xs text-gray-500">
            {api.id}
          </span>

        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          {api.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-400">
          {api.description}
        </p>
      </div>

      {/* API Route */}

      <section className="space-y-3">

        <h2 className="flex  items-center gap-2 text-sm font-semibold text-white">
          <Route size={17} className="text-blue-400" />
          API Endpoint
        </h2>

        <div dir="ltr" className="flex  flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#111318] p-4">

          <span
            className={`rounded-md border px-3 py-1.5 text-xs font-bold ${methodColors[api.method]}`}
          >
            {api.method}
          </span>

          <code className="break-all  text-sm text-gray-200">
            {api.api_route}
          </code>

        </div>

      </section>

      {/* Note */}

      {api.note && (
        <div className="flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">

          <Info
            size={18}
            className="mt-0.5 shrink-0 text-yellow-400"
          />

          <div>
            <h3 className="mb-1 text-sm font-semibold text-yellow-400">
              Important Note
            </h3>

            <p className="text-sm leading-6 text-gray-400">
              {api.note}
            </p>
          </div>

        </div>
      )}

      {/* Request */}

      <div className="space-y-3">

        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Code2 size={19} className="text-green-400" />
            Body Request
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Data sent to the server
          </p>
        </div>

        <JsonViewer
          title="Request Body"
          data={api.body_request}
        />

      </div>

      {/* Response */}

      <div className="space-y-3">

        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <FileJson size={19} className="text-purple-400" />
            Body Response
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Data returned by the server
          </p>
        </div>

        <JsonViewer
          title="Response Body"
          data={api.body_response}
        />

      </div>

    </div>
  );
}

export default function ApiDocumentation() {
  const [selectedId, setSelectedId] = useState(
    apiData[0]?.id ?? ""
  );

  const [search, setSearch] = useState("");

  const selectedApi = apiData.find(
    (api) => api.id === selectedId
  );

  const filteredApis = useMemo(() => {
    return apiData.filter((api) =>
      api.title.toLowerCase().includes(search.toLowerCase()) ||
      api.api_route.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#090a0e] text-white"
    >

      <div className="mx-auto flex min-h-screen max-w-[1600px]">

        {/* Sidebar */}

        <aside className="sticky top-0 flex h-screen w-80 shrink-0 flex-col border-l border-white/10 bg-[#0d0e13]">

          <div className="border-b border-white/10 p-6">

            <div className="flex items-center gap-3">

              <div className="flex size-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <FileJson size={23} />
              </div>

              <div>
                <h2 className="font-bold text-white">
                  API Documentation
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Developer Reference
                </p>
              </div>

            </div>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3">

              <Search size={16} className="text-gray-500" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی API..."
                className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
              />

            </div>

          </div>

          <div className="flex-1 overflow-y-auto p-4">

            <div className="mb-4 flex items-center justify-between px-2">

              <span className="text-xs font-semibold text-gray-500">
                فهرست API ها
              </span>

              <span className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-400">
                {filteredApis.length}
              </span>

            </div>

            <div className="space-y-1">

              {filteredApis.map((api) => (

                <button
                  key={api.id}
                  onClick={() => setSelectedId(api.id)}
                  className={`group flex w-full items-center justify-between rounded-lg px-3 py-3 text-right transition ${
                    selectedId === api.id
                      ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                      : "border border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >

                  <span className="truncate text-sm font-medium">
                    {api.title}
                  </span>

                  <ChevronLeft
                    size={15}
                    className="shrink-0 opacity-50"
                  />

                </button>

              ))}

              {filteredApis.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-gray-500">
                  نتیجه‌ای پیدا نشد.
                </p>
              )}

            </div>

          </div>

          <div className="border-t border-white/10 p-4 text-center text-xs text-gray-600">
            API Reference Documentation
          </div>

        </aside>

        {/* Main Content */}

        <main className="min-w-0 flex-1">

          <header className="sticky top-0 z-10 flex h-16 items-center border-b border-white/10 bg-[#090a0e]/90 px-8 backdrop-blur-xl">

            <div className="text-xs text-gray-500">
              Documentation
              <span className="mx-2">/</span>
              <span className="text-gray-300">
                {selectedApi?.title ?? "API"}
              </span>
            </div>

          </header>

          <div className="mx-auto max-w-5xl p-6 py-10 md:p-10">

            {selectedApi ? (
              <ApiDetails api={selectedApi} />
            ) : (
              <div className="py-24 text-center text-gray-500">
                هیچ API برای نمایش وجود ندارد.
              </div>
            )}

          </div>

        </main>

      </div>

    </div>
  );
}
