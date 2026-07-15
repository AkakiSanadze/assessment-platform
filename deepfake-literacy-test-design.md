# Deepfake Detection Literacy — Test Design Document

## 1. Overview
- **Test ID:** `deepfake-literacy`
- **Title:** 🧠 Deepfake Detection Literacy
- **Icon:** 🧠
- **Subtitle:** 20-question self-assessment — Visual Cues, Audio Artifacts, Source Checking, Skepticism Level
- **Description:** How well can you detect AI-generated media? Assess your deepfake detection literacy across visual, audio, source-verification, and critical-thinking dimensions.
- **Target Audience:** Social media users, journalists, educators, students, and anyone concerned about digital misinformation
- **Language:** English

## 2. Archetypes (Grade Bands)

| Grade | Label | Short Description |
|-------|-------|-------------------|
| A | 🛡️ Deepfake Sentinel | Expert-level detection — consistently spots deepfakes across all modalities |
| B | ✅ Literate Defender | Strong awareness — catches most fakes but may miss sophisticated ones |
| C | ⚠️ Casual Viewer | Average skills — catches obvious fakes, vulnerable to advanced AI |
| D | 🚨 Easily Deceived | Below average — vulnerable, needs active practice |
| F | ❌ Digital Naive | Highly vulnerable — needs to start with basics |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Visual Cues | 👁️ | 0.30 | How well you notice visual signs of deepfakes — lighting, skin texture, blinking, lip-sync |
| B | Audio Artifacts | 🎧 | 0.25 | Your ability to detect synthetic/manipulated audio — cadence, breathing, reverb |
| C | Source Checking | 🔍 | 0.25 | Your verification habits — reverse search, metadata, cross-referencing |
| D | Skepticism Level | 🛡️ | 0.20 | Healthy skepticism vs vulnerability — emotional manipulation awareness |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.0 ✓

## 4. Question Discrimination Matrix

| Question | Category | Discriminates Between | Why |
|----------|----------|----------------------|-----|
| A1 (blinking) | A | Sentinel vs Casual | Experts notice blinking patterns |
| A2 (lip-sync) | A | Literate vs Easily Deceived | Basic sync check separates aware from unaware |
| A3 (lighting) | A | Proficient vs Vulnerable | Inconsistent lighting detection is intermediate |
| A4 (skin texture) | A | Sentinel vs Aware | Waxy texture is a subtle tell |
| A5 (face edges) | A | Literate vs Casual | Blurring around edges is intermediate |
| B1 (cadence) | B | Proficient vs Easily Deceived | Robotic pauses are detectable with training |
| B2 (breathing) | B | Sentinel vs Literate | Missing breath sounds is subtle |
| B3 (reverb) | B | Literate vs Casual | Ambient mismatch awareness |
| B4 (pitch) | B | Proficient vs Vulnerable | Tonal shifts are intermediate |
| B5 (emotion) | B | Sentinel vs Aware | Emotional flatness is subtle |
| C1 (reverse search) | C | Literate vs Casual | Basic verification habit |
| C2 (source check) | C | Proficient vs Easily Deceived | Verification discipline |
| C3 (metadata) | C | Sentinel vs Literate | Advanced verification |
| C4 (cross-ref) | C | Literate vs Vulnerable | News cross-referencing habit |
| C5 (context) | C | Proficient vs Casual | Context verification |
| D1 (emotional content) | D | Proficient vs Easily Deceived | Emotional manipulation awareness |
| D2 (motivation) | D | Sentinel vs Vulnerable | Understanding creation motives |
| D3 (calm before react) | D | Literate vs Casual | Impulse control vs reaction |
| D4 (realistic can be fake) | D | Proficient vs Vulnerable | Recognizes AI capabilities |
| D5 (update knowledge) | D | Sentinel vs Literate | Continuous learning attitude |

**Coverage check:** Sentinel (7), Literate/Proficient (8), Casual/Aware (4), Easily Deceived/Vulnerable (6) ✓

## 5. Questions

### Category A: Visual Cues (Weight: 30%)
| ID | Text |
|----|------|
| A1 | I notice unnatural blinking patterns or lack of blinking in videos |
| A2 | I check for lip-sync mismatches between speech and mouth movement |
| A3 | I pay attention to inconsistent lighting or shadows on faces vs the background |
| A4 | I examine skin texture for unnatural smoothness or waxy appearance |
| A5 | I look for blurring or artifacts around the edges of faces in videos |

### Category B: Audio Artifacts (Weight: 25%)
| ID | Text |
|----|------|
| B1 | I listen for unnatural pauses or robotic cadence in speech |
| B2 | I notice when a voice lacks natural breathing sounds |
| B3 | I can detect mismatched ambient reverb or background noise |
| B4 | I pay attention to unusual pitch shifts or tonal inconsistencies |
| B5 | I recognize when a voice lacks natural emotional inflection |

### Category C: Source Checking (Weight: 25%)
| ID | Text |
|----|------|
| C1 | I use reverse image or video search to verify suspicious media |
| C2 | I check the original source and upload date before sharing content |
| C3 | I look for metadata or digital fingerprints to verify authenticity |
| C4 | I cross-reference suspicious content with reliable news sources |
| C5 | I verify the context — does the video match what reputable sources report? |

### Category D: Skepticism Level (Weight: 20%)
| ID | Text |
|----|------|
| D1 | I question highly emotional or sensational content before believing it |
| D2 | I consider the motivation behind why a video or audio clip was created |
| D3 | I stay calm and verify before reacting to shocking content |
| D4 | I recognize that even highly realistic content can be AI-generated fake |
| D5 | I actively update my understanding as deepfake technology evolves |

### Scale: 1 (Never) → 5 (Always)

## 6. Grade Bands

| Min% | Grade | Label | Description | prob | Color |
|------|-------|-------|-------------|------|-------|
| 85 | A | 🛡️ Deepfake Sentinel | Excellent deepfake detection literacy. You can identify AI-generated media across visual, audio, and source cues with high accuracy. Keep educating others and stay updated as technology evolves. | Detection: Expert | #10b981 |
| 70 | B | ✅ Literate Defender | Strong detection skills. You catch most deepfakes but sophisticated AI-generated media may still fool you in specific areas. Focus on your weakest category. | Detection: Proficient | #3b82f6 |
| 55 | C | ⚠️ Casual Viewer | Average deepfake literacy. You can spot obvious fakes but advanced deepfakes using the latest AI models can deceive you. Practice active verification habits daily. | Detection: Average | #f59e0b |
| 40 | D | 🚨 Easily Deceived | Below-average detection skills. You're vulnerable to deepfake-based disinformation. Start practicing basic verification techniques — reverse image search, checking sources. | Detection: At Risk | #ef4444 |
| 0 | F | ❌ Digital Naive | High vulnerability to deepfakes. You may not know what signs to look for or how to verify media. Start with the basics — blinking, skin texture, source checking. | Detection: Vulnerable | #dc2626 |

## 7. Category Recommendations

### Category A: Visual Cues 👁️
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start with the basics: watch for unnatural blinking, poor lip-sync, and inconsistent lighting. Practice on online deepfake detection quizzes weekly. |
| 70 | You have a good eye. Level up by learning about skin texture analysis, gaze inconsistencies, and teeth alignment — common failure points in AI-generated faces. |
| 100 | Excellent visual detection. Keep a critical eye and stay updated on new AI video models — they improve rapidly. |

### Category B: Audio Artifacts 🎧
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Listen for robotic cadence, unnatural pauses, and missing breath sounds. Compare the voice's rhythm to how people normally speak. |
| 70 | You catch obvious audio artifacts. Next, learn to spot mismatched ambient reverb, unnatural pitch transitions, and missing emotional inflection. |
| 100 | You have a trained ear. Stay ahead by following audio AI research — voice cloning quality improves every quarter. |

### Category C: Source Checking 🔍
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Start with reverse image search and checking the upload date. If the source is anonymous or the content feels "too perfect," be suspicious. |
| 70 | Good verification habits. Add metadata inspection and cross-referencing with trusted news sources to your toolkit. |
| 100 | Strong verification discipline. Share your methods with others — source checking is the most overlooked detection skill. |

### Category D: Skepticism Level 🛡️
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Develop healthy skepticism: always ask "Who created this and why?" before reacting. Shocking content is the most likely to be fake. |
| 70 | You have good critical instincts. Deepen them by learning about deepfake economics — political disinformation and financial scams drive most creation. |
| 100 | Excellent critical thinking. Channel your skepticism constructively — help others learn without becoming cynical about all media. |

## 8. Value Anchoring
- Deepfakes are used in 57%+ of disinformation campaigns (NewsGuard 2025). Improving your literacy by one band significantly reduces personal vulnerability.
- A single undetected deepfake can cost individuals thousands (romance scams, CEO fraud) and democracies millions (election interference).

## 9. Validation

### Perfect Score Test
- All questions → 5
- Each category: 25/25 = 100%
- Weighted: 100% × 0.30 + 100% × 0.25 + 100% × 0.25 + 100% × 0.20 = 100
- Expected grade: A (🛡️ Deepfake Sentinel)
- Expected score: 100 ✓

### Worst Score Test
- All questions → 1
- Each category: 5/25 = 20%
- Weighted: 20% × 0.30 + 20% × 0.25 + 20% × 0.25 + 20% × 0.20 = 20
- Expected grade: F (❌ Digital Naive)
- Expected score: 20 ✓

### Mixed Score Test
- All questions → 3
- Each category: 15/25 = 60%
- Weighted: 60% × 0.30 + 60% × 0.25 + 60% × 0.25 + 60% × 0.20 = 60
- Expected grade: C (⚠️ Casual Viewer)
- Expected score: 60 ✓

## 10. Visual Identity
- **Progress bar gradient:** `blue → blue-light → purple` (knowledge → awareness → mastery)
- **Results card gradient:** Default (#111827 → #1a2744)
- **4th stat label:** "Detection Level"
- **selected-5 color:** Green (grade A = green)
- **Theme:** Professional, security-conscious, blue-green-purple palette