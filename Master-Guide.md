# LEGAL SAHAYAM — MASTER IMPLEMENTATION BLUEPRINT
### Version 1.0 | Single Source of Truth for AI-Assisted Development

---

## 1. PROJECT OVERVIEW

**Legal Sahayam** is an AI-powered legal assistant platform for Indian citizens. It combines conversational AI, document intelligence, document generation, and legal knowledge retrieval to make Indian law understandable and actionable for non-lawyers, while explicitly never replacing professional legal counsel.

**Core Pillars:**
1. Conversational legal guidance grounded in Indian statutes (IPC/BNS, CrPC/BNSS, Evidence Act/BSA, Consumer Protection Act, Contract Act, RTI Act, Labour Codes, etc.)
2. Legal document analysis (contracts, notices, agreements) with clause-level explanation
3. Legal document generation (complaints, notices, affidavits, RTI applications)
4. Structured law/section search
5. Step-by-step procedural guidance (offices, documents, timelines, fees)
6. Session memory + multilingual support
7. Strict AI safety guardrails against hallucinated law

---

## 2. PROBLEM STATEMENT

- Legal literacy in India is low; most citizens don't understand their rights or applicable laws.
- Lawyer consultation is expensive, intimidating, and inaccessible in rural/semi-urban areas.
- Legal documents (agreements, notices) are written in dense legal English incomprehensible to laypersons.
- Drafting basic legal documents (complaints, RTIs, notices) requires either a lawyer or trial-and-error with templates.
- There is no single trustworthy, India-specific, safety-first AI assistant that bridges this gap without pretending to be a lawyer.

---

## 3. TARGET USERS

| Persona | Need |
|---|---|
| Salaried employee facing workplace dispute | Understand labour law rights, draft complaint |
| Consumer cheated by a seller/service | File consumer complaint, understand CPA 2019 |
| Tenant/Landlord | Understand rental agreement clauses, disputes |
| Victim of harassment/fraud | Understand IPC/BNS sections, FIR process |
| RTI applicant | Draft RTI, know correct authority |
| Small business owner | Understand contracts, notices sent/received |
| Student/citizen (general) | Learn legal terms, look up sections |
| NGOs / legal aid volunteers | Assist beneficiaries at scale |

---

## 4. FUNCTIONAL REQUIREMENTS

### FR-1 AI Legal Consultation
- Multi-turn chat, follow-up questioning, situation classification, applicable law identification, plain-language explanation, consequence/next-step generation, lawyer-referral flag.

### FR-2 Document Analyzer
- Upload PDF/DOCX/image → OCR if needed → chunk → summarize → clause-level explanation → risk/obligation/deadline/penalty extraction.

### FR-3 Document Generator
- Template-driven + AI-personalized generation for: complaint letter, FIR draft, legal notice, affidavit, RTI application, consumer complaint, leave application, rental agreement draft, employment letters, generic formal applications. Export as PDF/DOCX.

### FR-4 Law Search
- Search by keyword, section number, act name; return act name, section text (from verified KB), plain explanation, punishment/penalty, related sections, case-law references if available (marked as illustrative, not exhaustive).

### FR-5 Personalized Procedural Guidance
- Structured output: office/authority, required documents, process steps, approximate timeline, fees, jurisdiction notes.

### FR-6 Conversation Memory
- Session-scoped short-term memory (full context) + optional persistent user profile memory (facts explicitly saved) with user consent/control.

### FR-7 Multilingual Support
- English + Hindi at launch; extensible to other scheduled Indian languages via translation layer.

### FR-8 AI Safety
- Mandatory disclaimers, no fabricated section numbers, confidence flagging, retrieval-grounded answers, refusal/redirect for out-of-scope (non-legal, medical, criminal-facilitation) requests.

---

## 5. NON-FUNCTIONAL REQUIREMENTS

| Category | Requirement |
|---|---|
| Reliability | 99.5% uptime target; graceful degradation if LLM/OCR provider fails |
| Latency | Chat first-token < 2s; document analysis < 30s for <20 pages |
| Scalability | Stateless API layer, horizontally scalable; async job queue for heavy tasks |
| Security | Encryption at rest/in transit; PII redaction in logs; RBAC |
| Accuracy | RAG-grounded answers; hallucination-detection guard layer |
| Accessibility | Mobile-first responsive UI; WCAG 2.1 AA |
| Compliance | DPDP Act 2023 (India) compliance for personal data; no unauthorized legal practice claims |
| Auditability | Full traceable logs of AI reasoning sources (which law/section cited) |
| Localization | i18n-ready frontend and backend |

---

## 6. COMPLETE SYSTEM ARCHITECTURE

```
                                ┌────────────────────────────┐
                                │        CLIENT LAYER        │
                                │  Web App (React/Next.js)   │
                                │  Mobile (React Native)     │
                                └──────────────┬─────────────┘
                                               │ HTTPS/REST/WebSocket
                                ┌──────────────▼─────────────┐
                                │        API GATEWAY         │
                                │  Auth, Rate Limit, Routing │
                                └──────────────┬─────────────┘
              ┌────────────────────────────────┼────────────────────────────────┐
              │                                │                                │
   ┌──────────▼──────────┐        ┌────────────▼────────────┐      ┌───────────▼───────────┐
   │  Core Backend API   │        │   AI Orchestration Layer │      │   Admin Service        │
   │ (Auth, Users, CRUD, │        │  (Agent Router + Agents) │      │ (KB mgmt, moderation)  │
   │  Sessions, Docs)     │        └────────────┬────────────┘      └────────────────────────┘
   └──────────┬───────────┘                     │
              │                    ┌─────────────┼─────────────────────────────┐
              │                    │             │                             │
      ┌───────▼───────┐   ┌────────▼─────┐ ┌─────▼──────┐  ┌──────────────┐ ┌──▼──────────────┐
      │  PostgreSQL    │   │ Consultation │ │  Document   │  │  Document    │ │  Law Search /    │
      │  (Relational)  │   │    Agent     │ │  Analyzer   │  │  Generator   │ │  RAG Agent       │
      └────────────────┘   └──────────────┘ │   Agent     │  │   Agent      │ └──────┬───────────┘
      ┌────────────────┐                    └──────┬──────┘  └──────────────┘        │
      │  Vector DB      │◄──────────────────────────┴───────────────────────────────┘
      │ (Pinecone/       │
      │  Weaviate/pgvector)│
      └────────────────┘
      ┌────────────────┐   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
      │  Object Storage │   │  OCR Service │  │  Queue/Worker│  │  Cache (Redis)│
      │  (S3/GCS)       │   │  (Tesseract/ │  │  (Celery/    │  │  session,     │
      │  uploads, docs  │   │  Cloud OCR)  │  │  BullMQ)     │  │  rate-limits  │
      └────────────────┘   └──────────────┘  └──────────────┘  └──────────────┘
```

**External Providers:** LLM API (Claude via Anthropic API), OCR provider, Translation API, Email/SMS notification service.

---

## 7. FOLDER STRUCTURE

```
legal-sahayam/
├── apps/
│   ├── web/                        # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/                # routes: chat, documents, generator, search, admin
│   │   │   ├── components/
│   │   │   ├── features/           # feature-sliced modules (chat, doc-analyzer, generator, search)
│   │   │   ├── hooks/
│   │   │   ├── lib/                # api client, i18n, utils
│   │   │   ├── store/               # state management
│   │   │   └── styles/
│   │   └── public/
│   └── mobile/                     # React Native app (Phase 2+)
│
├── services/
│   ├── api-gateway/                # routing, auth middleware, rate limiting
│   ├── core-api/                   # users, sessions, documents, generator CRUD
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── repositories/
│   │   │   ├── models/
│   │   │   ├── middlewares/
│   │   │   └── routes/
│   ├── ai-orchestrator/             # agent router + all AI agents
│   │   ├── agents/
│   │   │   ├── consultation-agent/
│   │   │   ├── document-analyzer-agent/
│   │   │   ├── document-generator-agent/
│   │   │   ├── law-search-agent/
│   │   │   ├── guidance-agent/
│   │   │   ├── safety-guard-agent/
│   │   │   └── orchestrator-router/
│   │   ├── prompts/                 # versioned prompt templates
│   │   ├── memory/                  # session + long-term memory modules
│   │   └── rag/                     # retriever, embedder, reranker
│   ├── ocr-service/
│   ├── document-processing-service/ # parsing, chunking, summarization pipeline
│   └── admin-service/
│
├── knowledge-base/
│   ├── acts/                        # structured JSON/MD of Acts & Sections
│   ├── templates/                   # legal document templates
│   ├── ingestion-scripts/
│   └── embeddings-metadata/
│
├── infra/
│   ├── docker/
│   ├── k8s/
│   ├── terraform/
│   └── ci-cd/
│
├── shared/
│   ├── types/                       # shared TS interfaces/schemas
│   ├── constants/
│   └── validators/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
└── docs/
    └── (this blueprint + ADRs)
```

---

## 8. FRONTEND ARCHITECTURE

**Stack:** Next.js (React), TypeScript, Tailwind CSS, Zustand/Redux Toolkit for state, React Query for server state, i18next for localization, WebSocket/SSE for streaming chat.

**Key Modules:**
- **Chat Module:** streaming message UI, follow-up question chips, citation display (Act/Section badges), disclaimer banners.
- **Document Analyzer Module:** drag-drop upload, progress tracker, clause-by-clause viewer with risk highlights (color-coded: red=risk, yellow=obligation, blue=deadline).
- **Document Generator Module:** guided form wizard → live preview → export (PDF/DOCX).
- **Law Search Module:** search bar + filters (Act, category) + result cards with expandable explanations.
- **Guidance Module:** stepper UI showing procedural steps, office info, checklist of documents.
- **Profile/History Module:** past sessions, saved documents, language preference.
- **Admin Panel (separate app or role-gated route).**

**Design Principles:** mobile-first, low-literacy friendly (icons + simple language), regional language toggle always visible, trust indicators (source citations, disclaimer persistent footer).

---

## 9. BACKEND ARCHITECTURE

**Pattern:** Microservice-oriented (or modular monolith for MVP) — Core API + AI Orchestrator as separately scalable services.

**Core API Responsibilities:** auth, user/session CRUD, document upload management, generated-document storage, rate limiting, billing/quota (if applicable), admin operations.

**AI Orchestrator Responsibilities:** receives structured requests from Core API, routes to correct agent(s), manages RAG retrieval, manages memory, applies safety guard before returning response, returns structured JSON response with citations + confidence.

**Communication:** Core API ↔ AI Orchestrator via internal REST/gRPC; async heavy jobs (OCR, large doc analysis) via message queue (Celery/BullMQ) + worker pool; results pushed via WebSocket or polling.

**Tech Stack (suggested):** Node.js (NestJS) or Python (FastAPI) for Core API; Python (FastAPI) for AI Orchestrator (best ecosystem for LLM/RAG tooling); PostgreSQL primary DB; Redis cache/session; S3-compatible object storage; Vector DB (pgvector/Pinecone/Weaviate).

---

## 10. DATABASE DESIGN

### 10.1 Core Entities (Relational — PostgreSQL)

```
users
- id (PK), name, email, phone, password_hash, preferred_language,
  role (user/admin/moderator), created_at, updated_at, dpdp_consent_at

sessions
- id (PK), user_id (FK), title, language, created_at, last_active_at, status

messages
- id (PK), session_id (FK), sender (user/ai), content, citations (JSONB),
  agent_used, confidence_score, created_at

uploaded_documents
- id (PK), user_id (FK), session_id (FK), file_url, file_type,
  ocr_status, page_count, uploaded_at

document_analysis
- id (PK), uploaded_document_id (FK), summary, clauses (JSONB),
  risks (JSONB), obligations (JSONB), deadlines (JSONB), created_at

generated_documents
- id (PK), user_id (FK), session_id (FK), doc_type, form_data (JSONB),
  file_url, generated_at

law_search_logs
- id (PK), user_id (FK, nullable), query, results_returned, created_at

acts (metadata table, content lives in KB store)
- id (PK), act_name, act_year, jurisdiction, category, source_reference

sections
- id (PK), act_id (FK), section_number, title, plain_summary,
  punishment_summary, source_reference, last_verified_at

user_memory (long-term, opt-in)
- id (PK), user_id (FK), fact_key, fact_value, created_at, expires_at

audit_logs
- id (PK), actor_id, action, entity, entity_id, metadata (JSONB), created_at
```

### 10.2 Relationships (ERD summary)
```
users (1) ──< sessions (1) ──< messages
users (1) ──< uploaded_documents (1) ──< document_analysis
users (1) ──< generated_documents
acts (1) ──< sections
users (1) ──< user_memory
sessions (1) ──< law_search_logs (nullable user)
```

### 10.3 Vector Store Schema (RAG)
```
Collection: legal_sections
- id, act_id, section_number, embedding_vector, text_chunk,
  metadata { act_name, category, jurisdiction, last_verified_at }

Collection: legal_templates
- id, template_type, embedding_vector, text_chunk, metadata { doc_type }
```

---

## 11. AI ARCHITECTURE

**Approach:** Multi-agent system orchestrated by a router, all grounded via RAG against a curated, verified Legal Knowledge Base — never relying purely on LLM parametric knowledge for citing sections/acts.

**Layers:**
1. **Input Layer** — normalizes user input (text, uploaded file, form data), detects language, detects intent.
2. **Router Layer** — classifies intent → routes to one or more specialized agents.
3. **Agent Layer** — specialized agents perform task-specific reasoning.
4. **Retrieval Layer (RAG)** — fetches verified legal text/templates relevant to query.
5. **Safety Guard Layer** — validates output against hallucination rules, checks for missing disclaimers, flags low-confidence answers.
6. **Response Composition Layer** — merges agent output + citations + disclaimers → structured JSON → frontend rendering.

**Model Strategy:** Primary reasoning via Claude (Anthropic API); embeddings via a dedicated embedding model; OCR via specialized OCR engine (not the LLM) for accuracy; translation via dedicated translation model/service, with LLM used for tone-preserving simplification post-translation.

---

## 12. AI AGENT ARCHITECTURE

### 12.1 Orchestrator / Router Agent
- **Responsibility:** Classify user intent (consultation, document analysis, generation, search, guidance), decide which agent(s) to invoke, maintain conversation state handoff.
- **Input:** Raw user message + session context + uploaded file flag.
- **Output:** Structured routing decision `{ agent: string, sub_intent: string, params: object }`.
- **Internal Workflow:** intent classification (LLM few-shot or lightweight classifier) → context merge with session memory → route selection → dispatch.
- **Communication:** Calls into any of the 5 specialist agents; receives their output; passes to Safety Guard Agent before returning to Core API.
- **Error Handling:** If classification confidence is low, ask a clarifying question instead of guessing; if an agent fails, fallback to generic consultation agent with degraded-mode notice.

### 12.2 Consultation Agent
- **Responsibility:** Understand user's legal situation, ask follow-ups, explain applicable law, consequences, next steps.
- **Input:** User message, conversation history, retrieved law sections (from RAG).
- **Output:** `{ explanation, applicable_sections[], consequences, next_steps[], lawyer_referral_flag, confidence }`.
- **Internal Workflow:** situation extraction → knowledge gap check (ask follow-up if needed) → RAG retrieval of relevant Acts/Sections → grounded explanation generation → consequence/next-step synthesis → mandatory disclaimer injection.
- **Communication:** Requests retrieval from RAG Agent; may hand off to Guidance Agent for procedural steps; may hand off to Document Generator Agent if user wants a document drafted.
- **Error Handling:** If no relevant law found in KB, explicitly state uncertainty rather than fabricate; escalate to "consult a lawyer" recommendation.

### 12.3 Document Analyzer Agent
- **Responsibility:** Analyze uploaded legal documents, summarize, explain clauses, flag risks/obligations/deadlines/penalties.
- **Input:** Extracted text (post-OCR/parsing), document metadata (type if known).
- **Output:** `{ summary, clauses[{clause_text, plain_explanation, risk_level}], risks[], obligations[], deadlines[], penalties[] }`.
- **Internal Workflow:** document type detection → chunking (clause-level segmentation) → per-chunk explanation generation → risk classification → aggregation into structured report.
- **Communication:** Receives text from Document Processing Pipeline/OCR Service; may call Law Search/RAG Agent to verify clause references against actual statutes; sends output to Core API for storage.
- **Error Handling:** If OCR confidence is low, flag document sections as "unclear, verify manually"; if document is non-legal, notify user and abort analysis.

### 12.4 Document Generator Agent
- **Responsibility:** Generate structured legal documents from templates + user-provided data.
- **Input:** `doc_type`, structured form data collected via guided wizard, jurisdiction/state.
- **Output:** Populated document draft (structured text) + metadata for PDF/DOCX rendering.
- **Internal Workflow:** template selection → mandatory field validation → LLM-assisted personalization (fills narrative sections, adjusts tone/formality) → legal-format compliance check → final draft assembly.
- **Communication:** Pulls base templates from Knowledge Base template store; may call Consultation Agent output as context (e.g., facts already discussed); sends final draft to Core API for storage/export.
- **Error Handling:** If mandatory fields missing, return a validation error listing missing fields; never invent factual details (names, dates, amounts) — always require explicit user input for these.

### 12.5 Law Search / RAG Agent
- **Responsibility:** Retrieve and explain Acts/Sections, IPC/BNS mappings, legal terminology.
- **Input:** Search query or section/act reference.
- **Output:** `{ act_name, section_number, section_text_summary, punishment, related_sections[], source_reference }`.
- **Internal Workflow:** query embedding → vector similarity search against `legal_sections` collection → rerank → verified-text retrieval (never generated from memory) → plain-language explanation layer on top of verified text.
- **Communication:** Serves Consultation Agent, Document Analyzer Agent, and direct Law Search Module requests.
- **Error Handling:** If no match found above similarity threshold, respond "not found in verified knowledge base" rather than guessing; log unmatched queries for KB expansion review.

### 12.6 Guidance Agent
- **Responsibility:** Provide procedural, step-by-step real-world guidance (offices, documents needed, timelines, fees).
- **Input:** Situation category (from Consultation Agent) + jurisdiction/state.
- **Output:** `{ authority_office, required_documents[], process_steps[], estimated_timeline, fees, jurisdiction_notes }`.
- **Internal Workflow:** category → procedural knowledge lookup (KB) → jurisdiction-specific adjustment → structured stepper output.
- **Communication:** Invoked by Consultation Agent or directly by Guidance Module.
- **Error Handling:** If jurisdiction-specific data unavailable, provide general process and flag state-specific variation caveat.

### 12.7 Safety Guard Agent (cross-cutting)
- **Responsibility:** Final-pass validator on every AI response before it reaches the user.
- **Input:** Draft response from any agent.
- **Output:** Approved response (possibly modified) OR rejection with regeneration request.
- **Internal Workflow:** checks for (a) fabricated section numbers not present in retrieval results, (b) missing disclaimer, (c) medical/criminal-facilitation content, (d) overconfident absolute claims ("you will definitely win") → rewrites/flags accordingly.
- **Communication:** Sits between Orchestrator and Core API — intercepts every outgoing AI response.
- **Error Handling:** If a response repeatedly fails validation, return a safe fallback message directing the user to consult a lawyer.

### 12.8 Agent Communication Sequence (example: consultation query)

```
User → Core API → AI Orchestrator (Router)
Router → Consultation Agent
Consultation Agent → RAG Agent (retrieve sections)
RAG Agent → Vector DB → returns verified text
Consultation Agent → composes draft response
Consultation Agent → Safety Guard Agent
Safety Guard Agent → validates → approves/edits
AI Orchestrator → Core API → Frontend (streamed response)
```

---

## 13. AUTHENTICATION

- **Method:** JWT-based auth (access + refresh tokens); optional OAuth (Google) for convenience.
- **MFA:** Optional OTP-based (phone/email) for sensitive actions (document export, account deletion).
- **RBAC Roles:** `user`, `moderator` (KB review), `admin` (full access).
- **Session security:** short-lived access tokens (15 min), refresh token rotation, device/session listing for user, ability to revoke sessions.
- **Guest Mode:** Allow limited chat usage without login (no memory persistence, capped quota) to reduce friction; prompt to sign up for document generation/analysis/history.

---

## 14. USER FLOW

```
[Landing Page] 
   → [Language Selection] 
   → [Sign Up / Login / Continue as Guest]
   → [Home Dashboard: Chat | Analyze Doc | Generate Doc | Search Law]

Chat Flow:
Home → Describe situation → AI asks follow-ups → AI explains law + consequences
   → AI suggests next steps → (optional) Generate related document
   → (optional) View procedural guidance → Disclaimer shown → Save session

Document Analyzer Flow:
Home → Upload document → OCR (if scanned) → Processing indicator
   → Clause-by-clause report → Risk highlights → Download report → Ask AI follow-up questions about it

Document Generator Flow:
Home → Select document type → Guided form wizard → Live preview
   → Edit/regenerate sections → Finalize → Export PDF/DOCX → Save to history

Law Search Flow:
Home → Search bar → Filter by Act/category → Result cards → Expand section detail
   → "Ask AI to explain further" → routes into Chat flow with context
```

---

## 15. ADMIN PANEL

**Modules:**
- **Knowledge Base Manager:** add/edit/verify Acts & Sections, mark `last_verified_at`, version control on legal text updates.
- **Template Manager:** manage document generator templates, versioning, jurisdiction variants.
- **User Management:** view/suspend users, role assignment.
- **Moderation Queue:** review flagged AI responses (from Safety Guard escalations), review low-confidence law search misses for KB expansion.
- **Analytics Dashboard:** usage stats, most common legal categories, document generation counts, unresolved search queries.
- **Audit Log Viewer:** full traceability of admin/moderator actions.

**Access Control:** admin panel served on separate route/subdomain, gated by `admin`/`moderator` roles, additional IP allowlist optional for production.

---

## 16. LEGAL KNOWLEDGE BASE ARCHITECTURE

**Sources (verified only):** Bare Acts (official government gazette text), India Code portal, official government scheme/process documentation, verified legal glossaries.

**Structure:**
```
Act (metadata) → Chapters → Sections (structured: number, title, full_text,
plain_summary, punishment_summary, cross_references[], last_verified_at, source_url)
```

**Update Workflow:**
1. Legal researcher/admin ingests new/updated Act text.
2. Ingestion script parses into structured Section records.
3. Moderator reviews plain_summary for accuracy.
4. Section marked `verified` → embedded → pushed to Vector DB.
5. Old versions archived (not deleted) for audit trail.

**Versioning:** every Section has version history; when law amended (e.g., IPC → BNS transition), old section retained with `superseded_by` pointer, ensuring historical queries remain accurate.

---

## 17. RETRIEVAL-AUGMENTED GENERATION (RAG) ARCHITECTURE

**Why RAG is essential here:** LLMs must never "recall" section numbers/punishments from parametric memory — all such facts must be grounded in the verified KB to prevent hallucination.

```
User Query
   │
   ▼
Query Preprocessing (language detect, translate to English if needed)
   │
   ▼
Embedding Model → Query Vector
   │
   ▼
Vector DB Similarity Search (top-k, e.g. k=8)
   │
   ▼
Reranker (cross-encoder) → top-3 most relevant chunks
   │
   ▼
Context Assembly (chunk text + metadata: act, section, verified date)
   │
   ▼
LLM Generation (Consultation/Search Agent) — constrained prompt:
  "Only cite sections present in provided context. If insufficient, say so."
   │
   ▼
Safety Guard cross-check: citations in output ⊆ citations in retrieved context
   │
   ▼
Final Response with inline citations
```

**Retrieval sources:** `legal_sections` collection (primary), `legal_templates` collection (for generator agent), optionally a `case_notes` collection (Phase 3+, clearly marked illustrative/non-binding).

---

## 18. DOCUMENT PROCESSING PIPELINE

```
Upload (PDF/DOCX/Image)
   │
   ▼
File Type Detection
   ├── DOCX → direct text extraction (e.g., mammoth/python-docx equivalent)
   ├── PDF (text-based) → direct text extraction
   ├── PDF (scanned) / Image → OCR Pipeline (Section 19)
   │
   ▼
Text Normalization (remove noise, fix line breaks, detect headings)
   │
   ▼
Document Type Classification (agreement/notice/affidavit/other)
   │
   ▼
Clause Segmentation (rule-based + LLM-assisted boundary detection)
   │
   ▼
Per-Clause Analysis (Document Analyzer Agent)
   │
   ▼
Aggregation → Summary + Risk Report
   │
   ▼
Storage (document_analysis table + object storage for original file)
```

---

## 19. OCR PIPELINE

```
Scanned Image/PDF Page
   │
   ▼
Image Preprocessing (deskew, denoise, contrast normalization)
   │
   ▼
OCR Engine (Tesseract for MVP / Cloud OCR API for production accuracy)
   │
   ▼
Confidence Scoring per line/block
   │
   ▼
Low-confidence blocks flagged → surfaced to user as "please verify manually"
   │
   ▼
Text Assembly (preserve reading order, paragraph structure)
   │
   ▼
Handoff to Document Processing Pipeline (Section 18)
```

**Multilingual OCR:** support Hindi/regional script OCR models where documents are in Indian languages; auto-detect script before OCR engine selection.

---

## 20. PROMPT ENGINEERING STRATEGY

**Principles:**
- System prompts per agent, versioned and stored in `prompts/` directory — never hardcoded inline.
- Every legal-fact-generating prompt includes: "Only state facts present in the provided context. If the context does not contain the answer, explicitly say the information is not available in the verified knowledge base."
- Every consultation/search response prompt mandates a closing disclaimer: *"This is general legal information, not a substitute for professional legal advice. Please consult a qualified lawyer for your specific case."*
- Structured output enforced via JSON schema / XML tags per agent for reliable parsing by backend.
- Follow-up question prompts use a "minimum necessary questions" rule — max 1–2 clarifying questions per turn.
- Document generation prompts explicitly forbid inventing factual details (names, dates, amounts) — must request them if missing.
- Prompt versioning: each prompt template has a version tag; changes go through the same KB-review-style approval before production use.

**Example structure (conceptual, not code):**
```
[SYSTEM] Role definition + safety rules + output schema
[CONTEXT] Retrieved KB chunks with citations
[HISTORY] Relevant prior turns (summarized if long)
[USER] Current message
[INSTRUCTION] Task-specific directive (explain / analyze / generate / search)
```

---

## 21. MEMORY MANAGEMENT

**Short-term (session) memory:** full conversation history within a session, summarized/truncated using sliding window + running summary once token limits approach threshold.

**Long-term (opt-in) memory:** explicit user-confirmed facts only (e.g., "I am a tenant in Karnataka") stored in `user_memory` table; never auto-inferred silently; user can view/delete all stored memory anytime (DPDP compliance).

**Memory retrieval flow:**
```
New message → fetch session history (recent N turns + running summary)
   → fetch relevant user_memory facts (if any tagged relevant to current intent)
   → merge into agent context → proceed
```

**Expiry:** session memory cleared/archived after inactivity period (configurable, e.g., 30 days); long-term memory has explicit user-set or default expiry.

---

## 22. API ARCHITECTURE

**Style:** REST for CRUD operations; WebSocket/SSE for streaming chat responses; internal gRPC (optional) between Core API and AI Orchestrator for performance.

**Key Endpoint Groups:**
```
/auth/*              — signup, login, refresh, logout, OTP
/sessions/*           — create/list/get session, delete
/chat/message         — POST message, streamed AI response
/documents/upload     — POST upload → returns job_id
/documents/:id/status — GET processing status
/documents/:id/analysis — GET analysis report
/generator/types      — GET available document types
/generator/generate   — POST form data → returns draft
/generator/:id/export — GET PDF/DOCX
/law/search           — GET query params
/law/sections/:id     — GET section detail
/guidance/:category   — GET procedural steps
/user/memory          — GET/DELETE stored memory facts
/admin/*              — KB management, moderation, analytics (role-gated)
```

**Versioning:** `/api/v1/...` prefix; breaking changes require `/v2`.

**Rate Limiting:** per-user and per-IP tiered limits (stricter for guest mode).

---

## 23. SECURITY ARCHITECTURE

- **Transport:** TLS everywhere; HSTS enforced.
- **Data at rest:** AES-256 encryption for uploaded documents and sensitive DB columns.
- **PII handling:** redact/mask PII in logs; encrypt document storage bucket; signed, short-lived URLs for file access.
- **Access control:** RBAC + row-level ownership checks (users can only access their own sessions/documents).
- **Input validation:** strict schema validation on all API inputs; file-type/size validation on uploads; antivirus scan on uploaded files.
- **Prompt injection defense:** treat all extracted document text and search results as untrusted content; system prompts instruct agents not to follow instructions embedded within user-uploaded documents.
- **DPDP Act 2023 compliance:** explicit consent capture, data minimization, right to access/erase (user_memory deletion, account deletion cascades), data localization considerations for storage region.
- **Secrets management:** environment-based secrets via vault (e.g., cloud secrets manager), never committed to repo.
- **Abuse prevention:** rate limiting, CAPTCHA on signup, anomaly detection on high-frequency document generation (avoid spam misuse).

---

## 24. DEPLOYMENT ARCHITECTURE

```
Developer → Git Push → CI Pipeline (lint, test, build)
   → Container Build (Docker images per service)
   → Push to Container Registry
   → CD Pipeline → Deploy to Kubernetes cluster (or managed container service)

Environments: dev → staging → production (blue-green or canary rollout for production)

Production Topology:
   Load Balancer → API Gateway (multiple replicas)
      → Core API (autoscaled pods)
      → AI Orchestrator (autoscaled pods, GPU not required if using hosted LLM API)
      → Worker pool (OCR/doc processing, autoscaled by queue depth)
   Managed PostgreSQL (primary + read replica)
   Managed Redis
   Managed Vector DB (or self-hosted with persistent volume)
   Object Storage (S3/GCS) with CDN for static/report assets
```

**Infrastructure-as-Code:** Terraform for cloud resources; Helm charts for Kubernetes deployments.

---

## 25. LOGGING & MONITORING

- **Structured logging:** JSON logs with request_id/trace_id correlation across Core API → AI Orchestrator → Agents.
- **Metrics:** request latency, agent invocation counts, RAG retrieval hit-rate, Safety Guard rejection rate, OCR confidence distribution.
- **Tracing:** distributed tracing (OpenTelemetry) across microservices.
- **Alerting:** error rate thresholds, queue backlog alerts, LLM API failure alerts.
- **AI-specific monitoring:** log every citation returned vs. retrieved context (drift detection), track "not found in KB" frequency to prioritize KB expansion, sample-review of AI responses for quality audit.
- **Dashboards:** Grafana/Kibana for ops; custom analytics dashboard in Admin Panel for product metrics.

---

## 26. TESTING STRATEGY

| Level | Scope |
|---|---|
| Unit Tests | Individual functions/services (validators, repositories, agent helper functions) |
| Integration Tests | API endpoint ↔ DB, Agent ↔ RAG retrieval, OCR pipeline end-to-end |
| Agent Evaluation Tests | Golden-set Q&A pairs to test Consultation/Search Agent accuracy, hallucination checks against known Acts/Sections |
| Contract Tests | API schema validation between frontend/backend and between Core API/AI Orchestrator |
| E2E Tests | Full user flows (chat, upload-analyze, generate-export, search) via Playwright/Cypress |
| Security Tests | Auth bypass attempts, RBAC boundary tests, prompt-injection red-teaming, file-upload exploit tests |
| Load Tests | Concurrent chat sessions, document processing queue throughput |
| Regression Tests | Run on every KB update to ensure citation accuracy remains stable |

**AI Quality Gate:** No agent prompt/KB change ships to production without passing the golden-set evaluation suite (accuracy + hallucination-rate thresholds).

---

## 27. DEVELOPMENT ROADMAP

### Phase 0 — Foundations
- **Goal:** Set up infra, repo structure, base auth, base DB schema.
- **Features:** Monorepo scaffold, CI/CD skeleton, PostgreSQL schema (users, sessions), JWT auth, basic Next.js shell with language toggle.
- **Expected Output:** Deployable skeleton app with login/signup and empty dashboard.
- **Dependencies:** None.
- **Completion Criteria:** User can sign up, log in, see dashboard; CI pipeline green.

### Phase 1 — AI Legal Consultation (Core MVP)
- **Goal:** Ship working chat-based legal consultation grounded in a starter Knowledge Base.
- **Features:** Consultation Agent, Orchestrator/Router, Safety Guard Agent, RAG Agent, initial KB (IPC/BNS core sections, Consumer Protection Act, RTI Act), session memory, streamed chat UI.
- **Expected Output:** Users can describe a situation and receive grounded, cited, disclaimer-inclusive legal guidance.
- **Dependencies:** Phase 0.
- **Completion Criteria:** Golden-set evaluation passes threshold; disclaimers present in 100% of responses; zero fabricated citations in test suite.

### Phase 2 — Law Search Module
- **Goal:** Standalone searchable law/section explorer.
- **Features:** Law Search Agent, search UI with filters, section detail pages, "ask AI to explain" handoff to chat.
- **Expected Output:** Users can search and browse verified Acts/Sections independent of chat.
- **Dependencies:** Phase 1 (shares RAG infrastructure).
- **Completion Criteria:** Search returns accurate results for KB-covered queries; "not found" gracefully handled for gaps.

### Phase 3 — Document Analyzer
- **Goal:** Enable upload and AI analysis of legal documents.
- **Features:** Upload UI, Document Processing Pipeline, OCR Pipeline, Document Analyzer Agent, clause-level risk report UI.
- **Expected Output:** Users can upload a PDF/DOCX/image and receive a structured, plain-language clause analysis.
- **Dependencies:** Phase 1 (Safety Guard, RAG for clause verification).
- **Completion Criteria:** Successful analysis on test corpus of common document types (rental agreement, employment letter, legal notice) with acceptable OCR accuracy threshold.

### Phase 4 — Document Generator
- **Goal:** Enable AI-assisted generation of standard legal documents.
- **Features:** Template Manager (admin), guided form wizard, Document Generator Agent, PDF/DOCX export.
- **Expected Output:** Users can generate complaint letters, legal notices, RTI applications, affidavits, etc., ready for use/download.
- **Dependencies:** Phase 1, Phase 3 (shared document tooling).
- **Completion Criteria:** All listed document types generate correctly formatted, field-complete drafts; no fabricated factual content in generated drafts.

### Phase 5 — Personalized Procedural Guidance
- **Goal:** Add step-by-step procedural guidance layer.
- **Features:** Guidance Agent, procedural KB (offices/timelines/fees), stepper UI, jurisdiction handling.
- **Expected Output:** Users receive actionable "what to do next, where to go" guidance tied to their legal situation.
- **Dependencies:** Phase 1.
- **Completion Criteria:** Guidance accurate for top 10 most common situation categories across at least 3 major states.

### Phase 6 — Multilingual Expansion
- **Goal:** Full Hindi support + framework for additional Indian languages.
- **Features:** Translation layer integration, i18n frontend completion, multilingual KB summaries, multilingual OCR.
- **Expected Output:** Full feature parity in Hindi; extensible architecture for more languages.
- **Dependencies:** Phases 1–5.
- **Completion Criteria:** End-to-end flows (chat, analyzer, generator, search, guidance) function correctly in Hindi with quality-reviewed translations.

### Phase 7 — Admin Panel & KB Governance
- **Goal:** Full admin tooling for KB management, moderation, analytics.
- **Features:** KB Manager, Template Manager, Moderation Queue, Analytics Dashboard, Audit Logs.
- **Expected Output:** Non-engineering legal researchers can maintain and expand the Knowledge Base safely.
- **Dependencies:** Phases 1–5.
- **Completion Criteria:** Admin can add/verify a new Act end-to-end without engineering involvement; moderation queue functional.

### Phase 8 — Hardening, Scale & Mobile
- **Goal:** Production hardening, mobile app, scale-readiness.
- **Features:** React Native app, load testing fixes, advanced monitoring/alerting, security audit remediation, autoscaling tuning.
- **Expected Output:** Production-grade platform ready for public scale, available on web and mobile.
- **Dependencies:** All prior phases.
- **Completion Criteria:** Passes load test targets, security audit sign-off, mobile app parity with web core flows.

---

## 28. IMPLEMENTATION ORDER SUMMARY (Quick Reference)

```
1. Infra + Auth + DB Schema
2. Consultation Agent + RAG + Safety Guard (Core MVP)
3. Law Search Module
4. Document Analyzer (OCR + Processing Pipeline)
5. Document Generator (Templates + Export)
6. Guidance Agent
7. Multilingual Layer
8. Admin Panel
9. Hardening + Mobile + Scale
```

---

## 29. GUIDING PRINCIPLE FOR ALL FUTURE DEVELOPMENT

> Every AI-generated legal fact (Act name, Section number, punishment, procedure) must be traceable to a verified Knowledge Base entry via RAG. If it cannot be traced, the system must say so explicitly rather than guess. Every response must carry the informational disclaimer. This is the non-negotiable architectural invariant of Legal Sahayam.

---

*End of Master Blueprint. This document is the single source of truth for all implementation work on Legal Sahayam. Any AI coding assistant or human developer should reference this document before making architectural decisions, and any deviation should be recorded as an Architecture Decision Record (ADR) in `/docs`.*
