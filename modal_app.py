"""
Modal Serverless GPU Microservice for ሊቁ ዮሐንስ አፈወርቅ (Liqu Yohannes Afework)
Deploy with your Modal account (e.g. `modal deploy modal_app.py`),
then copy the generated ASGI URL into AI Studio Secrets as MODAL_ENDPOINT_URL.
"""

import base64
import tempfile
from typing import List, Optional

import modal

app = modal.App("liqu-yohannes-afework-ai")

image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install(
        "fastapi[standard]>=0.115.0",
        "sentence-transformers>=3.0.0",
        "faster-whisper>=1.0.3",
        "numpy>=1.26.0",
    )
)


@app.cls(
    image=image,
    gpu="T4",
    scaledown_window=120,
)
class OrthodoxAIWorker:
    @modal.enter()
    def load_models(self):
        from sentence_transformers import SentenceTransformer
        from faster_whisper import WhisperModel

        self.embedder = SentenceTransformer("BAAI/bge-m3")
        self.whisper = WhisperModel("small", device="cuda", compute_type="float16")

    @modal.method()
    def rank_documents(self, query: str, documents: List[dict], top_k: int = 5) -> List[dict]:
        import numpy as np

        if not documents:
            return []

        texts = [d["text"] for d in documents]
        q_vec = self.embedder.encode([query], normalize_embeddings=True)[0]
        d_vecs = self.embedder.encode(texts, normalize_embeddings=True)
        scores = np.dot(d_vecs, q_vec)

        ranked = sorted(
            [
                {"id": documents[i]["id"], "score": float(scores[i])}
                for i in range(len(documents))
            ],
            key=lambda x: x["score"],
            reverse=True,
        )
        return ranked[:top_k]

    @modal.method()
    def transcribe_audio(self, audio_b64: str, language: Optional[str] = None) -> str:
        raw = base64.b64decode(audio_b64)
        with tempfile.NamedTemporaryFile(suffix=".webm", delete=True) as tmp:
            tmp.write(raw)
            tmp.flush()
            lang_code = "am" if language and "am" in language.lower() else None
            segments, _ = self.whisper.transcribe(tmp.name, language=lang_code)
            return " ".join(seg.text.strip() for seg in segments).strip()


@app.function(image=image)
@modal.asgi_app()
def fastapi_app():
    from fastapi import FastAPI
    from pydantic import BaseModel

    web_app = FastAPI(title="Liqu Yohannes Afework Modal GPU API")
    worker = OrthodoxAIWorker()

    class SearchRequest(BaseModel):
        query: str
        documents: List[dict]
        top_k: int = 5

    class TranscribeRequest(BaseModel):
        audio_base64: str
        mime_type: str = "audio/webm"
        language: Optional[str] = "am"

    @web_app.post("/semantic_search")
    async def semantic_search(req: SearchRequest):
        matches = worker.rank_documents.remote(req.query, req.documents, req.top_k)
        return {"matches": matches}

    @web_app.post("/transcribe")
    async def transcribe(req: TranscribeRequest):
        text = worker.transcribe_audio.remote(req.audio_base64, req.language)
        return {"text": text}

    return web_app
