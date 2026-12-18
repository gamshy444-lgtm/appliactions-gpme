"""Schémas JSON de sortie de chaque agent (imposés au modèle via --json-schema)."""

CATEGORIES = ["hook", "story_coherence", "dialogue", "character_consistency",
              "visual_quality", "engagement_potential", "production_readiness"]
AGENTS = ["researcher", "strategist", "storywriter", "dialogue", "creative_director",
          "video_producer", "critic", "quality_control", "orchestrator"]
FIXABLE = ["researcher", "strategist", "storywriter", "dialogue", "creative_director", "video_producer"]

S = {"type": "string"}
N = {"type": "number"}
I = {"type": "integer"}
B = {"type": "boolean"}


def arr(items):
    return {"type": "array", "items": items}


def obj(props, required=None):
    return {"type": "object", "properties": props,
            "required": list(props) if required is None else required}


CHANGELOG = arr(S)
ISSUE = obj({"severity": {"type": "string", "enum": ["critical", "major", "minor"]},
             "target": {"type": "string", "enum": FIXABLE},
             "problem": S, "fix": S})
SCORES = obj({c: {"type": "integer", "minimum": 1, "maximum": 10} for c in CATEGORIES})

RESEARCH = obj({
    "formats": arr(obj({"name": S, "why_it_works": S, "structure": S})),
    "audience": obj({"core": S, "interests": arr(S), "emotional_triggers": arr(S)}),
    "trends": arr(S), "recommendations": arr(S), "pitfalls": arr(S),
    "sources": arr(S), "confidence_note": S, "changelog": CHANGELOG})

CONCEPT = obj({
    "title": S, "logline": S, "target_audience": S, "emotion": S, "promise": S,
    "hook": obj({"visual": S, "line": S, "why": S}), "hook_variants": arr(S),
    "twist_idea": S, "settings": arr(S),
    "rejected_ideas": arr(obj({"idea": S, "reason": S})), "changelog": CHANGELOG})

CHARACTER = obj({"name": S, "age": S, "role": S, "trait": S, "desire": S, "flaw": S, "look": S})
STORY = obj({
    "title": S, "characters": arr(CHARACTER),
    "settings": arr(obj({"name": S, "description": S})),
    "scenes": arr(obj({"n": I, "title": S, "setting": S, "duration_s": N, "action": S,
                       "raw_dialogue": arr(obj({"speaker": S, "line": S})), "purpose": S})),
    "clue": S, "twist": S, "ending": S, "full_story": S, "total_duration_s": N,
    "changelog": CHANGELOG})

DIALOGUE = obj({
    "voices": arr(obj({"character": S, "voice_style": S, "tics": S})),
    "scenes": arr(obj({"n": I, "lines": arr(obj({"speaker": S, "line": S, "delivery": S}))})),
    "notes_for_storywriter": S, "changelog": CHANGELOG})

VISUALS = obj({
    "style_bible": obj({"render_style": S, "palette": arr(S), "lighting": S, "camera_default": S}),
    "character_sheets": arr(obj({"name": S, "sheet": S})),
    "setting_sheets": arr(obj({"name": S, "sheet": S})),
    "scene_prompts": arr(obj({"n": I, "prompt": S, "negative_prompt": S})),
    "changelog": CHANGELOG})

PRODUCTION = obj({
    "title": S, "total_duration_s": N,
    "scenes": arr(obj({"n": I, "start_s": N, "end_s": N, "camera": S, "character_motion": S,
                       "animation": S, "dialogue_timing": arr(obj({"t": N, "speaker": S, "line": S})),
                       "sfx": S})),
    "voice_casting": arr(obj({"character": S, "voice": S, "direction": S})),
    "voice_over": S,
    "subtitles": obj({"style": S, "rules": arr(S)}),
    "editing": obj({"rhythm": S, "transitions": S, "music": S, "opening_3s": S, "ending": S}),
    "changelog": CHANGELOG})

CRITIQUE = obj({
    "scores": SCORES, "issues": arr(ISSUE),
    "previous_feedback_check": arr(obj({"issue": S, "resolved": B, "comment": S})),
    "verdict": {"type": "string", "enum": ["pass", "fail"]}, "justification": S})

QC = obj({
    "scores": SCORES,
    "sections_check": arr(obj({"section": S, "ok": B, "comment": S})),
    "issues": arr(ISSUE), "approved": B, "report": S})

ESCALATION = obj({
    "action": {"type": "string", "enum": ["reroute", "accept_with_reservations", "abort"]},
    "target": {"type": "string", "enum": FIXABLE + ["none"]},
    "instruction": S, "justification": S})

VOICE_SCRIPT = obj({
    "characters": arr(obj({"name": S,
                           "gender": {"type": "string", "enum": ["male", "female"]},
                           "age": {"type": "string", "enum": ["child", "teenager", "young adult", "middle-aged", "elderly"]},
                           "pitch": {"type": "string", "enum": ["very low pitch", "low pitch", "moderate pitch", "high pitch", "very high pitch"]},
                           "style": {"type": "string", "enum": ["none", "whisper"]}, "notes": S})),
    "lines": arr(obj({"scene": I, "speaker": S, "t": N, "subtitle": S, "spoken": S, "emotion": S})),
    "changelog": CHANGELOG})

BY_AGENT = {"researcher": RESEARCH, "strategist": CONCEPT, "storywriter": STORY,
            "dialogue": DIALOGUE, "creative_director": VISUALS, "video_producer": PRODUCTION,
            "critic": CRITIQUE, "quality_control": QC, "orchestrator": ESCALATION, "voice_director": VOICE_SCRIPT}
