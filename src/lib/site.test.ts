import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  FAQS,
  MUNICIPALITIES,
  MUNICIPALITY_COORDS,
  PHONES,
  WHATSAPP_DEFAULT_MESSAGE,
  resolveSiteUrl,
  whatsappUrl,
} from "./site";

describe("whatsappUrl", () => {
  it("apunta al número de BIOAGRAS con el mensaje prellenado", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/573012140219");
    expect(url.searchParams.get("text")).toBe(WHATSAPP_DEFAULT_MESSAGE);
  });

  it("el mensaje prellenado solo pide litros y ubicación", () => {
    expect(WHATSAPP_DEFAULT_MESSAGE).toMatch(/litros/);
    expect(WHATSAPP_DEFAULT_MESSAGE).toMatch(/ubicado/);
    expect(WHATSAPP_DEFAULT_MESSAGE).not.toMatch(/correo|contraseña|c[eé]dula|nit|direcci[oó]n/i);
  });

  it("codifica caracteres especiales del mensaje", () => {
    expect(whatsappUrl("¿20 litros & Girón?")).toContain("%C2%BF20%20litros%20%26%20Gir%C3%B3n%3F");
  });
});

describe("resolveSiteUrl", () => {
  it("devuelve null si la variable no está definida", () => {
    expect(resolveSiteUrl(undefined)).toBeNull();
    expect(resolveSiteUrl("  ")).toBeNull();
  });

  it("normaliza el dominio a su origen", () => {
    expect(resolveSiteUrl("https://ejemplo.co/")).toBe("https://ejemplo.co");
  });

  it("rechaza URLs inválidas, sin https o con el valor de ejemplo", () => {
    expect(() => resolveSiteUrl("no es una url")).toThrow();
    expect(() => resolveSiteUrl("http://ejemplo.co")).toThrow(/https/);
    expect(() => resolveSiteUrl("https://TU-DOMINIO-AQUI")).toThrow(/ejemplo/);
  });

  it("permite http solo en local", () => {
    expect(resolveSiteUrl("http://localhost:3000")).toBe("http://localhost:3000");
  });
});

describe("datos del negocio", () => {
  it("incluye solo los teléfonos confirmados", () => {
    expect(PHONES.map((p) => p.display)).toEqual(["301 214 0219", "315 771 9550"]);
  });

  it("incluye los cuatro municipios confirmados", () => {
    expect([...MUNICIPALITIES]).toEqual(["Bucaramanga", "Floridablanca", "Girón", "Piedecuesta"]);
  });

  it("ubica cada municipio dentro del Área Metropolitana de Bucaramanga", () => {
    for (const m of MUNICIPALITIES) {
      const [lat, lng] = MUNICIPALITY_COORDS[m];
      expect(lat).toBeGreaterThan(6.9);
      expect(lat).toBeLessThan(7.2);
      expect(lng).toBeGreaterThan(-73.25);
      expect(lng).toBeLessThan(-73.0);
    }
  });

  it("tiene las cinco preguntas frecuentes del brief", () => {
    expect(FAQS).toHaveLength(5);
  });
});

/** Reglas del brief que no deben romperse al editar textos. */
describe("guardián de contenido", () => {
  const root = join(__dirname, "..");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.(tsx?|css)$/.test(name) && !name.endsWith(".test.ts")) files.push(path);
    }
  };
  walk(root);
  const source = files.map((f) => readFileSync(f, "utf8")).join("\n");

  it.each([
    ["hogares", /hogar/i],
    ["colegios", /colegio/i],
    ["biodiésel", /biodi[eé]sel/i],
    ["precios por litro", /\$\s?\d/],
    ["correos", /[\w.-]+@[\w-]+\.[a-z]{2,}/i],
    ["redes sociales", /(facebook|instagram|tiktok|linkedin)\.com/i],
    ["texto de relleno", /lorem ipsum/i],
    [
      "tokens de diseño retirados",
      /\b(bg|text|border|decoration)-(mint|leaf|oil|oil-soft|mist|slate-copy)\b|pixel-corners/,
    ],
  ])("no menciona %s", (_label, pattern) => {
    expect(source).not.toMatch(pattern);
  });
});
