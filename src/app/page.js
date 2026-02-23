"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const PHONE = "17878101793";

  const [nombre, setNombre] = useState("");
  const [pueblo, setPueblo] = useState("");
  const [tipo, setTipo] = useState("Cocina");

  // NUEVO: forma y medidas estructuradas
  const [forma, setForma] = useState("En L"); // Recta | En L | En U
  const [largoRecta, setLargoRecta] = useState(""); // para Recta
  const [ladoA, setLadoA] = useState(""); // para L y U
  const [ladoB, setLadoB] = useState(""); // para L y U
  const [ladoC, setLadoC] = useState(""); // para U

  // Opcionales útiles para cotizar mejor
  const [altoGabinetesPared, setAltoGabinetesPared] = useState("30");
  const [profBase, setProfBase] = useState("24");
  const [profPared, setProfPared] = useState("12");

  // Material / herrajes / luces
  const [material, setMaterial] = useState("Melamina");
  const [luces, setLuces] = useState("Ninguna"); // Ninguna | Spot light | Strip light | Ambas
  const [correderas, setCorrederas] = useState("Soft close"); // Soft close | Regular
  const [goznes, setGoznes] = useState("Soft close"); // Soft close | Regular

  const [presupuesto, setPresupuesto] = useState("");
  const [cuando, setCuando] = useState("Esta semana");
  const [notas, setNotas] = useState("");

  const medidasResumen = useMemo(() => {
    const clean = (v) => (v || "").trim();

    const baseExtra = [
      `Base: ${clean(profBase)}"`,
      `Pared: ${clean(profPared)}"`,
      `Altos (pared): ${clean(altoGabinetesPared)}"`,
    ].filter(Boolean);

    if (forma === "Recta") {
      const L = clean(largoRecta);
      const lines = [
        `Forma: Recta`,
        `Largo: ${L ? `${L}` : "—"}`,
        baseExtra.length ? `Detalles: ${baseExtra.join(" | ")}` : null,
      ].filter(Boolean);
      return lines.join(" | ");
    }

    if (forma === "En L") {
      const A = clean(ladoA);
      const B = clean(ladoB);
      const lines = [
        `Forma: En L`,
        `Lado A: ${A ? A : "—"}`,
        `Lado B: ${B ? B : "—"}`,
        baseExtra.length ? `Detalles: ${baseExtra.join(" | ")}` : null,
      ].filter(Boolean);
      return lines.join(" | ");
    }

    // En U
    const A = clean(ladoA);
    const B = clean(ladoB);
    const C = clean(ladoC);
    const lines = [
      `Forma: En U`,
      `Lado A: ${A ? A : "—"}`,
      `Lado B: ${B ? B : "—"}`,
      `Lado C: ${C ? C : "—"}`,
      baseExtra.length ? `Detalles: ${baseExtra.join(" | ")}` : null,
    ].filter(Boolean);
    return lines.join(" | ");
  }, [forma, largoRecta, ladoA, ladoB, ladoC, profBase, profPared, altoGabinetesPared]);

  const medidasValidas = useMemo(() => {
    const has = (v) => (v || "").trim().length > 0;

    if (forma === "Recta") return has(largoRecta);
    if (forma === "En L") return has(ladoA) && has(ladoB);
    return has(ladoA) && has(ladoB) && has(ladoC); // En U
  }, [forma, largoRecta, ladoA, ladoB, ladoC]);

  const message = useMemo(() => {
    const lines = [
      "Hola Innovation Cabinets & More",
      "",
      "Quiero una cotización:",
      `• Nombre: ${nombre?.trim() || "—"}`,
      `• Ubicación (pueblo): ${pueblo?.trim() || "—"}`,
      `• Tipo de proyecto: ${tipo || "—"}`,
      `• Medidas aprox.: ${medidasResumen || "—"}`,
      `• Material preferido: ${material || "—"}`,
      `• Luces: ${luces || "—"}`,
      `• Correderas (gavetas): ${correderas || "—"}`,
      `• Goznes/Bisagras: ${goznes || "—"}`,
      `• Presupuesto (opcional): ${presupuesto?.trim() || "—"}`,
      `• ¿Para cuándo?: ${cuando || "—"}`,
      notas?.trim() ? `• Notas: ${notas.trim()}` : null,
      "",
      "¿Qué disponibilidad tienen para visita/medición? 📐",
    ].filter(Boolean);

    return lines.join("\n");
  }, [
    nombre,
    pueblo,
    tipo,
    medidasResumen,
    material,
    luces,
    correderas,
    goznes,
    presupuesto,
    cuando,
    notas,
  ]);

  const waUrl = useMemo(() => {
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  }, [message]);

  const isValid = nombre.trim() && pueblo.trim() && medidasValidas;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black text-white px-6">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Innovation Cabinets & More <span className="inline-block">🚀</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto">
            Diseño y fabricación de gabinetes personalizados en Puerto Rico. Calidad premium, precisión y acabados modernos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* FORM */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <h2 className="text-xl font-semibold mb-4">Solicitar Cotización</h2>

            <div className="space-y-4">
              <Field label="Nombre *">
                <input
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Clarissa Feliciano"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                />
              </Field>

              <Field label="Ubicación (pueblo) *">
                <input
                  value={pueblo}
                  onChange={(e) => setPueblo(e.target.value)}
                  placeholder="Ej: Guayanilla / Ponce / Arecibo"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Tipo de proyecto">
                  <select
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Cocina</option>
                    <option>Baño</option>
                    <option>Closet</option>
                    <option>Lavandería</option>
                    <option>Oficina</option>
                    <option>Otro</option>
                  </select>
                </Field>

                <Field label="Material preferido">
                  <select
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Melamina</option>
                    <option>MDF</option>
                    <option>Madera</option>
                    <option>PVC / WPC</option>
                    <option>Aluminio + Cristal</option>
                    <option>No sé / Recomiéndame</option>
                  </select>
                </Field>
              </div>

              {/* NUEVO: forma y medidas por cajas */}
              <div className="rounded-2xl bg-black/20 border border-white/10 p-4">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Forma del área *">
                    <select
                      value={forma}
                      onChange={(e) => setForma(e.target.value)}
                      className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                    >
                      <option>Recta</option>
                      <option>En L</option>
                      <option>En U</option>
                    </select>
                  </Field>

                  <Field label='Altos (pared) * (pulgadas)'>
                    <input
                      value={altoGabinetesPared}
                      onChange={(e) => setAltoGabinetesPared(e.target.value)}
                      placeholder='Ej: 30'
                      className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                    />
                  </Field>
                </div>

                {forma === "Recta" && (
                  <div className="mt-4">
                    <Field label="Largo total * (ej: 12' o 144&quot;)">
                      <input
                        value={largoRecta}
                        onChange={(e) => setLargoRecta(e.target.value)}
                        placeholder="Ej: 12' 6&quot;  (o 150&quot;)"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                  </div>
                )}

                {forma === "En L" && (
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <Field label="Lado A * (ej: 9' o 108&quot;)">
                      <input
                        value={ladoA}
                        onChange={(e) => setLadoA(e.target.value)}
                        placeholder="Ej: 9'"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                    <Field label="Lado B * (ej: 7' o 84&quot;)">
                      <input
                        value={ladoB}
                        onChange={(e) => setLadoB(e.target.value)}
                        placeholder="Ej: 7'"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                  </div>
                )}

                {forma === "En U" && (
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <Field label="Lado A *">
                      <input
                        value={ladoA}
                        onChange={(e) => setLadoA(e.target.value)}
                        placeholder="Ej: 8'"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                    <Field label="Lado B *">
                      <input
                        value={ladoB}
                        onChange={(e) => setLadoB(e.target.value)}
                        placeholder="Ej: 6'"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                    <Field label="Lado C *">
                      <input
                        value={ladoC}
                        onChange={(e) => setLadoC(e.target.value)}
                        placeholder="Ej: 8'"
                        className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                      />
                    </Field>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Field label='Profundidad Base (pulgadas)'>
                    <input
                      value={profBase}
                      onChange={(e) => setProfBase(e.target.value)}
                      placeholder='Ej: 24'
                      className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                    />
                  </Field>

                  <Field label='Profundidad Pared (pulgadas)'>
                    <input
                      value={profPared}
                      onChange={(e) => setProfPared(e.target.value)}
                      placeholder='Ej: 12'
                      className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                    />
                  </Field>
                </div>
              </div>

              {/* NUEVO: luces / herrajes */}
              <div className="grid grid-cols-2 gap-4">
                <Field label="Luces">
                  <select
                    value={luces}
                    onChange={(e) => setLuces(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Ninguna</option>
                    <option>Spot light</option>
                    <option>Strip light</option>
                    <option>Ambas</option>
                  </select>
                </Field>

                <Field label="Correderas (gavetas)">
                  <select
                    value={correderas}
                    onChange={(e) => setCorrederas(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Soft close</option>
                    <option>Regular</option>
                  </select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Goznes / Bisagras">
                  <select
                    value={goznes}
                    onChange={(e) => setGoznes(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Soft close</option>
                    <option>Regular</option>
                  </select>
                </Field>

                <Field label="¿Para cuándo?">
                  <select
                    value={cuando}
                    onChange={(e) => setCuando(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                  >
                    <option>Esta semana</option>
                    <option>En 2 semanas</option>
                    <option>Este mes</option>
                    <option>Próximo mes</option>
                    <option>Solo estoy cotizando</option>
                  </select>
                </Field>
              </div>

              <Field label="Presupuesto (opcional)">
                <input
                  value={presupuesto}
                  onChange={(e) => setPresupuesto(e.target.value)}
                  placeholder="Ej: $3,500 - $5,000"
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30"
                />
              </Field>

              <Field label="Notas (opcional)">
                <textarea
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej: Puertas shaker, color, si hay isla, backsplash, fascia con LED, etc."
                  rows={2}
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-white/30 resize-none"
                />
              </Field>

              <a
                href={isValid ? waUrl : "#"}
                onClick={(e) => {
                  if (!isValid) e.preventDefault();
                }}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-2 inline-flex w-full items-center justify-center rounded-xl px-6 py-3 font-semibold shadow-lg transition
                  ${
                    isValid
                      ? "bg-white text-black hover:scale-[1.02] active:scale-[0.99]"
                      : "bg-white/20 text-white/60 cursor-not-allowed"
                  }`}
              >
                Enviar por WhatsApp
              </a>

              {!isValid && (
                <p className="text-sm text-zinc-400">
                  Completa <b>Nombre</b>, <b>Pueblo</b> y las <b>Medidas</b> según la forma para enviar.
                </p>
              )}
            </div>
          </div>

          {/* PREVIEW */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <h2 className="text-xl font-semibold mb-4">Vista previa del mensaje</h2>

            <div className="rounded-xl bg-black/40 border border-white/10 p-4 whitespace-pre-wrap text-zinc-200 leading-relaxed">
              {message}
            </div>

            <p className="text-sm text-zinc-400 mt-4">
              Tip: ahora el cliente te manda medidas “tipo plano”, y tú respondes como taller serio…
              sin pagar CRM 😄
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          © {new Date().getFullYear()} Innovation Cabinets & More
        </p>
      </div>
    </main>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-sm text-zinc-300 mb-2">{label}</span>
      {children}
    </label>
  );
}