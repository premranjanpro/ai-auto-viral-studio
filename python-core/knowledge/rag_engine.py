"""
AI-AutoViral-Studio: Viral RAG & Semantic Vector Knowledge Engine
Provides semantic vector retrieval for viral hook templates, creator memory, and long-document to shorts synthesis.
"""

import math
import re
from typing import List, Dict, Any

class ViralRAGEngine:
    def __init__(self):
        # Curated Million-View Viral Transcripts & Hooks Vector Corpus
        self.corpus = [
            {
                "id": "vh_001",
                "category": "attitude",
                "hook": "लोग अक्सर पूछते हैं आपका बेटा कैसा है... हमने कहा बड़ी ही शान से आया है मेरा शहजादा!",
                "keywords": ["attitude", "swagger", "royal", "beta", "respect", "swag", "ego", "style"],
                "views": "14.2M",
                "retentionRate": "96%"
            },
            {
                "id": "vh_002",
                "category": "comedy",
                "hook": "अमीर अपने कुत्ते को बच्चा कहते हैं और गरीब अपने बच्चे को कुत्ता कहता है!",
                "keywords": ["comedy", "relatable", "middle class", "rich", "dog", "money", "funny", "family"],
                "views": "28.5M",
                "retentionRate": "94%"
            },
            {
                "id": "vh_003",
                "category": "brainrot",
                "hook": "Wait! Stop scrolling right now because space is way more terrifying than you were taught in school!",
                "keywords": ["space", "astronomy", "black hole", "shocking", "science", "facts", "terrifying"],
                "views": "45.1M",
                "retentionRate": "98%"
            },
            {
                "id": "vh_004",
                "category": "motivation",
                "hook": "असली फोकस का मतलब है उन 1000 अच्छी चीज़ों को 'ना' बोलना जो आपका ध्यान भटकाती हैं!",
                "keywords": ["focus", "steve jobs", "billionaire", "success", "career", "work", "discipline", "goals"],
                "views": "19.8M",
                "retentionRate": "95%"
            },
            {
                "id": "vh_005",
                "category": "history",
                "hook": "2000 साल पहले सम्राट अशोक ने दुनिया का सबसे रहस्यमय 9 वैज्ञानिकों का गुप्त संगठन क्यों बनाया था?",
                "keywords": ["history", "ashoka", "ancient", "mystery", "secret", "india", "archaeology", "aliens"],
                "views": "22.3M",
                "retentionRate": "93%"
            },
            {
                "id": "vh_006",
                "category": "horror",
                "hook": "रात के ठीक 3:00 बजे अगर आप किसी वीरान स्टेशन पर अकेले हों तो कभी पीछे मत मुड़ना!",
                "keywords": ["horror", "3am", "ghost", "paranormal", "scary", "mystery", "station", "night"],
                "views": "31.4M",
                "retentionRate": "97%"
            },
            {
                "id": "vh_007",
                "category": "tech",
                "hook": "साल 2050 में इंसान के दिमाग में न्यूरालिंक चिप होगी और 80% नौकरियां रोबोट संभालेंगे!",
                "keywords": ["ai", "future", "tech", "singularity", "robot", "neuralink", "cyberpunk", "2050"],
                "views": "18.6M",
                "retentionRate": "92%"
            },
            {
                "id": "vh_008",
                "category": "money",
                "hook": "अगर आपके पास मोबाइल और इंटरनेट है तो बिना ₹1 लगाए महीने के ₹50,000 कमाने का यह सीक्रेट AI हैक देखो!",
                "keywords": ["money", "passive income", "student", "earn online", "side hustle", "ai tool", "business"],
                "views": "52.0M",
                "retentionRate": "99%"
            }
        ]

    def _tokenize(self, text: str) -> List[str]:
        return [w.lower() for w in re.findall(r'\b\w+\b', text) if len(w) > 2]

    def search_similar_hooks(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """Semantic Keyword & Cosine Similarity search over viral knowledge base."""
        q_tokens = set(self._tokenize(query))
        scored = []

        for item in self.corpus:
            item_tokens = set(item["keywords"] + self._tokenize(item["hook"]))
            intersection = q_tokens.intersection(item_tokens)
            score = len(intersection) / (math.sqrt(len(q_tokens) or 1) * math.sqrt(len(item_tokens) or 1) + 1e-5)
            
            # Boost if category matched
            if item["category"].lower() in query.lower():
                score += 0.5

            scored.append((score, item))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [item for _, item in scored[:top_k]]

    def chunk_document_to_shorts_scenes(self, document_text: str, num_scenes: int = 4) -> List[Dict[str, Any]]:
        """RAG Document Chunker: Extracts high-retention 60-second scenes from long articles/PDFs."""
        sentences = [s.strip() for s in re.split(r'[.!?।\n]+', document_text) if len(s.strip()) > 15]
        if not sentences:
            sentences = ["Exploring the core viral truth behind this topic."]

        chunk_size = max(1, len(sentences) // num_scenes)
        scenes = []
        for i in range(min(num_scenes, len(sentences))):
            part = " ".join(sentences[i * chunk_size : (i + 1) * chunk_size]) or sentences[-1]
            scenes.append({
                "sceneNumber": i + 1,
                "durationSeconds": 12,
                "voiceText": part,
                "imagePrompt": f"Cinematic 3D render representing: {part[:60]}, 8k resolution, vertical 9:16",
                "sfx": "whoosh" if i % 2 == 0 else "vine_boom"
            })
        return scenes

rag_engine = ViralRAGEngine()
