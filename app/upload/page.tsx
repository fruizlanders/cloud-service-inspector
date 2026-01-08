"use client";

import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("logfile", file);

    const res = await fetch("/api/inspect", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    if (res.ok) {
      localStorage.setItem("inspectionResult", JSON.stringify(result));
      window.location.href = "/report";
    } else {
      alert("Error: " + (result.error || "Unknown"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Cloud Service Health Inspector
      </h1>
      <p className="mb-6 text-gray-700">
        Sube un archivo JSON con logs de órdenes de servicio para obtener un
        diagnóstico operativo automático.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept=".json"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          disabled={!file || loading}
          className="w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
        >
          {loading ? "Analizando..." : "Diagnosticar"}
        </button>
      </form>

      <div className="mt-8 p-4 bg-gray-50 rounded">
        <h2 className="font-semibold mb-2">¿No tienes logs?</h2>
        <a
          href="/samples/orders_sample.json"
          download
          className="text-blue-600 hover:underline"
        >
          Descargar ejemplo
        </a>
      </div>
    </div>
  );
}
