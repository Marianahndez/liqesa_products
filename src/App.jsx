import React from "react";
import products from "./productos.json";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 w-full">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800 text-center">
        Productos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((item, idx) => {
          const hasPDF =
            item.fichas &&
            Array.isArray(item.fichas) &&
            item.fichas.some((f) => f && f.toLowerCase().includes("pdf"));

          return (
            <div
              key={idx}
              className={`bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition cursor-pointer ${
                hasPDF ? "" : "hidden"
              }`}
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-3">
                {item.name}
              </h2>

              <p className="text-sm text-gray-500 mb-4">ID: {item.product}</p>

              {/* Botones de fichas técnicas */}
              {hasPDF ? (
                <div className="space-y-2">
                  {item.fichas.map(
                    (pdf, i) =>
                      pdf &&
                      pdf.toLowerCase().includes("pdf") && (
                        <a
                          key={i}
                          href={pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full text-center bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                        >
                          Ver ficha técnica {i + 1}
                        </a>
                      )
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-400">Sin ficha técnica</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
