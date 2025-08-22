// Datos actualizados de antifúngicos
const antifungicosData = [
    {
      nombre: "Anidulafungina (Equinocandina)",
      mecanismo: "Inhibe 1,3-β-D-glucano sintasa → bloquea síntesis de pared celular.",
      adme: "A: IV (no absorción oral).\nD: 84% proteínas plasmáticas.\nM: No hepático, degradación espontánea.\nE: Biliar/fecal.\nt½: 40–50 h.",
      celulasDiana: "Pared celular de levaduras (Candida).",
      espectro: "Candida spp. (fungicida), Aspergillus (fungistático).",
      farmacodinamica: "Fungicida selectivo sobre hongos → baja toxicidad en células humanas (no tienen glucano).",
      embarazo: "Categoría C.",
      usos: "Candidemia, candidiasis invasiva.",
      efectosAdversos: "Flebitis, hipopotasemia, ↑ enzimas hepáticas."
    },
    {
      nombre: "Caspofungina (Equinocandina)",
      mecanismo: "Inhibe 1,3-β-D-glucano sintasa.",
      adme: "A: IV.\nD: 97% proteínas.\nM: Hepático (acetilación/hidrolisis).\nE: Biliar y renal.\nt½: 9–11 h.",
      celulasDiana: "Pared celular de levaduras.",
      espectro: "Candida (fungicida), Aspergillus (fungistático).",
      farmacodinamica: "Acción dependiente de concentración.",
      embarazo: "Categoría C.",
      usos: "Candidemia, aspergilosis refractaria.",
      efectosAdversos: "Fiebre, hepatotoxicidad."
    },
    {
      nombre: "Micafungina (Equinocandina)",
      mecanismo: "Inhibe 1,3-β-D-glucano sintasa.",
      adme: "A: IV.\nD: >99% proteínas.\nM: Hepático leve.\nE: Biliar.\nt½: 10–17 h.",
      celulasDiana: "Pared celular de Candida en mucosas.",
      espectro: "Candida (fungicida), Aspergillus.",
      farmacodinamica: "Eficaz para profilaxis en inmunocomprometidos.",
      embarazo: "Categoría C.",
      usos: "Candidiasis invasiva, profilaxis en trasplante.",
      efectosAdversos: "Hepatotoxicidad, flebitis."
    },
    {
      nombre: "Nistatina (Polieno)",
      mecanismo: "Se une al ergosterol → forma poros en membrana.",
      adme: "A: No absorbida oral (uso tópico/loca).\nD: Local.\nM: N/A.\nE: Fecal.\nt½: No definido.",
      celulasDiana: "Membrana de Candida superficial.",
      espectro: "Candida spp. (no sistémica).",
      farmacodinamica: "Fungicida local.",
      embarazo: "Categoría A (segura en embarazo).",
      usos: "Candidiasis oral, vaginal, cutánea.",
      efectosAdversos: "Irritación, diarrea."
    },
    {
      nombre: "Anfotericina B (Polieno)",
      mecanismo: "Se une a ergosterol → poros en membrana → fuga iónica.",
      adme: "A: IV.\nD: Unión 90–95% proteínas, se acumula en hígado, bazo, riñón.\nM: Lento, hístico.\nE: Renal y biliar.\nt½: ≈15 días.",
      celulasDiana: "Membrana celular fúngica.",
      espectro: "Amplio (Candida, Aspergillus, Cryptococcus, Mucorales, dimórficos).",
      farmacodinamica: "Fungicida dependiente de concentración.",
      embarazo: "Categoría B (seguro en gestación).",
      usos: "Infecciones fúngicas sistémicas graves.",
      efectosAdversos: "Nefrotoxicidad, fiebre, escalofríos, hipokalemia."
    },
    {
      nombre: "Imidazoles (Ketoconazol, Miconazol)",
      mecanismo: "Inhiben 14α-desmetilasa (CYP51) → bloquea ergosterol.",
      adme: "Ketoconazol: VO, absorción depende de pH gástrico, metabolismo hepático CYP3A4, eliminación biliar, t½ 2–8 h.\nMiconazol: Tópico/vaginal.",
      celulasDiana: "Membrana celular.",
      espectro: "Candida, dermatofitos.",
      farmacodinamica: "Fungistáticos (fungicidas a altas dosis).",
      embarazo: "Ketoconazol C, Miconazol C.",
      usos: "Tiñas, candidiasis mucocutánea.",
      efectosAdversos: "Hepatotoxicidad, inhibición esteroides."
    },
    {
      nombre: "Triazoles",
      mecanismo: "Inhiben 14α-desmetilasa → ↓ ergosterol.",
      adme: "Itraconazol: VO, absorción con comida ácida, metabolismo hepático CYP3A4, t½ 24–42 h.\nVoriconazol: VO/IV, metabolismo hepático CYP2C19, CYP3A4, t½ 6 h.\nPosaconazol: VO, biodisponibilidad con alimentos grasos, metabolismo glucuronidación, t½ 35 h.\nIsavuconazol: VO/IV, buena biodisponibilidad, metabolismo CYP3A4, t½ 56–104 h.",
      celulasDiana: "Membrana celular.",
      espectro: "Itraconazol: Histoplasma, Blastomyces, Sporothrix, Aspergillus.\nVoriconazol: Aspergilosis invasiva (primera línea).\nPosaconazol: Aspergillus, Mucorales.\nIsavuconazol: Aspergilosis, mucormicosis.",
      farmacodinamica: "Fungistático.",
      embarazo: "Itraconazol C, Voriconazol D, Posaconazol C, Isavuconazol C.",
      usos: "Itraconazol: Histoplasmosis, blastomicosis.",
      efectosAdversos: "Ver ficha individual."
    },
    {
      nombre: "Terbinafina (Alilamina)",
      mecanismo: "Inhibe escualeno epoxidasa → ↓ ergosterol, ↑ escualeno tóxico.",
      adme: "A: VO/tópico.\nD: 99% proteínas, se deposita en piel, uñas, cabello.\nM: Hepático (CYP2C9, 2C19, 2C8, 1A2).\nE: Renal y biliar.\nt½: 200–400 h en tejidos.",
      celulasDiana: "Membrana en dermatofitos.",
      espectro: "Dermatofitos (Trichophyton, Epidermophyton, Microsporum).",
      farmacodinamica: "Fungicida.",
      embarazo: "B.",
      usos: "Onicomicosis, tiñas.",
      efectosAdversos: "Hepatotoxicidad, alteración gusto."
    },
    {
      nombre: "Flucitosina (Antimetabolito)",
      mecanismo: "Transportada por permeasa → convertida a 5-FU → inhibe síntesis de ADN/ARN.",
      adme: "A: VO, biodisponibilidad 80–90%.\nD: Buena penetración LCR.\nM: Hepático parcial.\nE: Renal.\nt½: 3–6 h.",
      celulasDiana: "Núcleo (síntesis ADN/ARN).",
      espectro: "Cryptococcus, Candida (en combinación).",
      farmacodinamica: "Fungistática.",
      embarazo: "C.",
      usos: "Con anfotericina B en meningitis criptocócica.",
      efectosAdversos: "Mielosupresión, hepatotoxicidad."
    },
    {
      nombre: "Griseofulvina",
      mecanismo: "Se une a tubulina → inhibe mitosis; se deposita en queratina.",
      adme: "A: VO, mejor con comidas grasas.\nD: Se deposita en piel, pelo, uñas.\nM: Hepático (CYP450).\nE: Renal y biliar.\nt½: 24 h.",
      celulasDiana: "Células en mitosis de dermatofitos.",
      espectro: "Dermatofitos.",
      farmacodinamica: "Fungistática.",
      embarazo: "X (teratógeno).",
      usos: "Tiñas, onicomicosis (ya desplazado).",
      efectosAdversos: "Hepatotoxicidad, cefalea, inducción CYP450."
  }
];

export default antifungicosData;
