"use client";

import { useEffect, useState } from "react";

type InspectionResult = {
  summary: {
    health_score: number;
    total_orders: number;
    healthy_orders: number;
    stuck_orders: any[];
    failed_orders: any[];
  };
  recommendations: string[];
  preview: { order_id: string; status: string }[];
};

export default function ReportPage() {
  const [result, setResult] = useState<InspectionResult | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("inspectionResult");
    if (stored) {
      setResult(JSON.parse(stored));
    } else {
      window.location.href = "/upload";
    }
  }, []);

  if (!result) return <div className="p-8">Cargando diagnóstico...</div>;

  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Resultado del Diagnóstico</h1>

      <div className="bg-white border rounded p-6 mb-8">
        <div className="text-center">
          <div className="text-5xl font-bold text-green-600">
            {result.summary.health_score}%
          </div>
          <div className="text-gray-600">Salud del servicio</div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Recomendaciones</h2>
        <ul className="list-disc pl-5 space-y-1">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="text-gray-800">
              {rec}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">Vista previa de órdenes</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-3 py-2 text-left">Order ID</th>
                <th className="border px-3 py-2 text-left">Estado</th>
              </tr>
            </thead>
            <tbody>
              {result.preview.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{row.order_id}</td>
                  <td className="border px-3 py-2">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded ${
                        row.status === "ACTIVE"
                          ? "bg-green-200 text-green-800"
                          : row.status === "PENDING"
                            ? "bg-yellow-200 text-yellow-800"
                            : "bg-red-200 text-red-800"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={() => (window.location.href = "/upload")}
          className="text-blue-600 hover:underline"
        >
          ← Analizar otro archivo
        </button>
      </div>
    </div>
  );
}
