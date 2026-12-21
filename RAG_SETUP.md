# Portfolio RAG

Standalone Vercel function: POST /api/chat with JSON {query, history}.

Implementation: reviewed public corpus, BM25-style lexical retrieval, Groq generation, explicit abstention and validated source identifiers. No dependency on Nexus RAG or its inactive endpoint. No embeddings or vector database are used for this small corpus.

## Activation
Set GROQ_API_KEY and PORTFOLIO_RAG_MODEL in Vercel server environment settings. Select a model available in your Groq account that supports JSON-object output. Never prefix the key with VITE_ or commit it. Redeploy after configuration. Without configuration, the API returns explicitly labelled search excerpts.

## Verification
Run node --test tests/portfolio-rag.test.js, npm run lint and npm run build. Tests mock generation; they do not establish live provider access or factual entailment. Validate actual provider answers, latency and citation rendering before release.

## Remaining release work
Connect the captured chat interface after removing all reference-owner fallbacks; expand and review the portfolio corpus; align citation routes with the final rebuild; configure persistent deployment-level rate limiting before enabling paid inference publicly; verify grounding with an evaluation question set. Source-ID validation alone does not prove that every generated claim is supported. The separate service is not deployed yet.
