"""
📁 Viral Sound FX Library & Trigger Catalog
"""

from typing import Dict, List, Any

SFX_LIBRARY = {
    "vine_boom": {
        "name": "💥 Vine Boom",
        "description": "Bass-boosted shock sound for shocking revelations",
        "triggerKeywords": ["शॉकिंग", "shocking", "wait", "रुको", "सच", "truth", "खौफ", "धमाका"]
    },
    "whoosh": {
        "name": "💨 Fast Whoosh",
        "description": "Clean air transition sound when scenes or captions change",
        "triggerKeywords": ["scene_change", "next", "अगला", "देखिये"]
    },
    "cash_register": {
        "name": "💰 Cash Register Ding",
        "description": "Cha-ching money sound for revenue & success moments",
        "triggerKeywords": ["करोड़", "money", "rupees", "अमीर", "दौलत", "profit", "कमाई"]
    },
    "dramatic_thud": {
        "name": "🥁 Dramatic Cinematic Thud",
        "description": "Deep cinematic impact hit for serious hooks and twists",
        "triggerKeywords": ["रहस्य", "secret", "never", "मौत", "danger"]
    },
    "laugh_track": {
        "name": "🤣 Comedy Laugh & Chuckle",
        "description": "Spontaneous laughter audio for comedy punchlines",
        "triggerKeywords": ["funny", "मजाक", "हंसी", "joke", "कुत्ता", "कुत्ते", "lol", "lmao"]
    }
}

class SoundCatalog:
    def get_all_sfx(self) -> Dict[str, Any]:
        return SFX_LIBRARY

    def detect_sfx_triggers(self, script_text: str) -> List[Dict[str, Any]]:
        triggers = []
        text_lower = script_text.lower()
        
        for sfx_key, data in SFX_LIBRARY.items():
            for kw in data["triggerKeywords"]:
                if kw in text_lower:
                    triggers.append({
                        "sfxKey": sfx_key,
                        "name": data["name"],
                        "matchedKeyword": kw
                    })
                    break
        return triggers
