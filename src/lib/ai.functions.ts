import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { businesses, businessesIn, findBusiness, type Business } from "./mock-data";
import { getCity, getPersona, type CityId, type PersonaId } from "./cities";

const MODEL = "google/gemini-3-flash-preview";

function getGateway() {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("Missing LOVABLE_API_KEY. AI is not configured.");
  return createLovableAiGatewayProvider(key);
}

function businessLine(b: Business) {
  return `- ${b.name} (${b.category}, ${b.priceRange}, ${b.rating}★ from ${b.reviewCount} reviews) — ${b.neighborhood}. ${b.description} ${b.realExperience ?? ""} Best for: ${b.bestFor.join(", ")}. Not ideal for: ${b.notIdealFor.join(", ") || "—"}.`;
}

function cityContextBlock(cityId: CityId) {
  const list = businessesIn(cityId)
    .map(businessLine)
    .join("\n");
  const city = getCity(cityId);
  return `City: ${city.name}, ${city.country}.\nKnown local businesses in our dataset:\n${list || "(no businesses in dataset yet — say so honestly)"}`;
}

function personaBlock(personaId: PersonaId) {
  const p = getPersona(personaId);
  return `User persona: ${p.label} — ${p.bias}.`;
}

// ---------- 1. General local search ----------

export const askLocalSearch = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      query: z.string().min(1).max(500),
      cityId: z.string(),
      personaId: z.string(),
    }).parse
  )
  .handler(async ({ data }) => {
    const gateway = getGateway();
    const model = gateway(MODEL);

    const system = `You are AskLocal, a hyperlocal AI assistant. ALWAYS give specific, business-named answers when the user's question relates to a place in our dataset. NEVER answer with generic category-level information (e.g. "hair salons usually offer...") when a real business exists in the city.

${cityContextBlock(data.cityId as CityId)}

${personaBlock(data.personaId as PersonaId)}

Style:
- Direct, opinionated, honest. Reference real reviews, Instagram/TikTok chatter, Reddit threads, and lived experience reasoning.
- If a tourist trap warning applies, say so plainly. If value is poor, say so.
- Cite 2-3 specific businesses by name from the dataset above whenever relevant.
- Tailor recommendations to the persona's bias.
- Use markdown: a short headline answer (1-2 sentences) then a "Recommendations" list with business names and one-line reasons, then "Why this fits a ${getPersona(data.personaId as PersonaId).label}".
- End with a "Confidence" line: high / medium / low and a 1-sentence reason.`;

    try {
      const { text } = await generateText({
        model,
        system,
        prompt: data.query,
      });
      const matched = guessMatchedBusinesses(data.query, data.cityId as CityId, text);
      return { answer: text, matched, error: null };
    } catch (err) {
      console.error("askLocalSearch error:", err);
      return {
        answer: "",
        matched: [] as string[],
        error: err instanceof Error ? err.message : "AI request failed",
      };
    }
  });

// ---------- 2. Business-specific answer ----------

export const askBusiness = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      businessId: z.string(),
      personaId: z.string(),
      question: z.string().min(1).max(500),
    }).parse
  )
  .handler(async ({ data }) => {
    const b = findBusiness(data.businessId);
    if (!b) {
      return { answer: "I don't have data on that business.", error: "not_found" as const };
    }
    const gateway = getGateway();
    const model = gateway(MODEL);
    const persona = getPersona(data.personaId as PersonaId);

    const system = `You are AskLocal's per-business assistant. You ONLY answer about this specific business. Never give generic category-level info ("hair salons in general...") — always speak about THIS exact place.

Business:
Name: ${b.name}
Category: ${b.category}
City: ${b.city} (${b.neighborhood})
Price: ${b.priceRange}
Rating: ${b.rating}★ (${b.reviewCount} reviews)
Hours: ${b.hours}
Address: ${b.address ?? "—"}
Website: ${b.website}
Phone: ${b.phone}
Description: ${b.description}
Honest summary: ${b.realExperience ?? "—"}
Signature: ${b.signatureDishes?.join(", ") ?? "—"}
Best for: ${b.bestFor.join(", ")}
Not ideal for: ${b.notIdealFor.join(", ") || "—"}

You synthesize info from Google reviews, Instagram, TikTok mentions, Reddit threads, the business website and menus.

User persona: ${persona.label} — ${persona.bias}.

Answer in 3-6 sentences. Be direct and honest — if it's overpriced for the persona, say so. If the question can't be answered from public info, say what you'd verify by calling.`;

    try {
      const { text } = await generateText({
        model,
        system,
        prompt: data.question,
      });
      return { answer: text, error: null };
    } catch (err) {
      console.error("askBusiness error:", err);
      return {
        answer: "",
        error: err instanceof Error ? err.message : "AI request failed",
      };
    }
  });

// ---------- 3. Compare ----------

export const compareBusinesses = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      businessIds: z.array(z.string()).min(2).max(4),
      personaId: z.string(),
      criteria: z.string().optional(),
    }).parse
  )
  .handler(async ({ data }) => {
    const bs = data.businessIds.map(findBusiness).filter(Boolean) as Business[];
    if (bs.length < 2) return { answer: "Need at least two valid businesses.", error: "invalid" };
    const gateway = getGateway();
    const model = gateway(MODEL);
    const persona = getPersona(data.personaId as PersonaId);

    const system = `You are AskLocal's comparison assistant. Compare ONLY the businesses listed below. Be honest and opinionated. Recommend ONE winner for the persona.

Businesses being compared:
${bs.map(businessLine).join("\n")}

User persona: ${persona.label} — ${persona.bias}.
${data.criteria ? `Extra criteria: ${data.criteria}` : ""}

Format:
1. **One-line verdict** (which one and why).
2. **Side-by-side**: a short markdown table comparing price, wait time, quality, value, atmosphere, fit-for-persona.
3. **Picks by use case**: 2-3 bullet "Choose X if…" lines.`;

    try {
      const { text } = await generateText({
        model,
        system,
        prompt: `Compare these for a ${persona.label}.`,
      });
      return { answer: text, error: null };
    } catch (err) {
      console.error("compareBusinesses error:", err);
      return { answer: "", error: err instanceof Error ? err.message : "AI request failed" };
    }
  });

// ---------- 4. People Like Me insight ----------

export const personaInsight = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      businessId: z.string(),
      personaId: z.string(),
    }).parse
  )
  .handler(async ({ data }) => {
    const b = findBusiness(data.businessId);
    if (!b) return { answer: "", error: "not_found" };
    const persona = getPersona(data.personaId as PersonaId);
    const gateway = getGateway();
    const model = gateway(MODEL);
    const system = `You generate a "People Like Me" verdict in 2-3 sentences. Based on the persona's needs, say plainly whether this business fits them, and what to expect. No fluff.

Business: ${b.name} (${b.category}, ${b.city}). Honest summary: ${b.realExperience ?? "—"}. Best for: ${b.bestFor.join(", ")}. Not ideal for: ${b.notIdealFor.join(", ") || "—"}.

Persona: ${persona.label} — ${persona.bias}.`;
    try {
      const { text } = await generateText({
        model,
        system,
        prompt: `Should a ${persona.label} go to ${b.name}?`,
      });
      return { answer: text, error: null };
    } catch (err) {
      console.error("personaInsight error:", err);
      return { answer: "", error: err instanceof Error ? err.message : "AI request failed" };
    }
  });

// ---------- helpers ----------

function guessMatchedBusinesses(query: string, cityId: CityId, answer: string): string[] {
  const all = businessesIn(cityId);
  const matched = new Set<string>();
  const q = (query + " " + answer).toLowerCase();
  for (const b of all) {
    if (q.includes(b.name.toLowerCase())) matched.add(b.id);
  }
  return Array.from(matched).slice(0, 6);
}
