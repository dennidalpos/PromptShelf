# LLM02 — Design a local inference system: models, hardware, serving, scaling and limits

Basis: vLLM documentation (https://docs.vllm.ai/), Home and feature list.

vLLM lists as features: efficient management of attention key and value memory (PagedAttention), continuous batching of incoming requests, chunked prefill and prefix caching, many quantization formats (FP8, INT8, INT4, GPTQ/AWQ, GGUF and more), high-throughput serving with several decoding algorithms, and an OpenAI-compatible API server. The documentation is for a developer preview unless you choose the stable release, so check the version you deploy.
1. Turn the use case into measurable needs: tokens per request, concurrency, latency, context length, languages.
2. List candidate open-weight models and serving runtimes; check licenses, versions and hardware requirements in the official sources.
3. For each candidate, estimate memory (weights plus attention cache) and throughput on the hardware, including the effect of quantization; note what does not fit.
4. Choose the serving design: API compatibility, batching, queueing, authentication, logging without sensitive content.
5. Plan a benchmark on the real hardware with representative prompts and pass criteria (latency percentiles, throughput; see QUA07).
6. Record the design, its limits, the fallback and the upgrade path.

Mode: read-only. Change nothing; report.

Request: [replace this line; e.g. "LLM02: design the on-premises inference service for the support use case"]
