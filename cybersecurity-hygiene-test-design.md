# Cybersecurity Hygiene Score — Test Design Document

## 1. Overview

- **Test ID:** `cybersecurity-hygiene`
- **Title:** 🛡️ Cybersecurity Hygiene Score
- **Icon:** 🛡️
- **Subtitle:** 20-question test — Passwords, 2FA, Phishing, Device Security
- **Description:** How good is your cybersecurity hygiene? Not about knowing theory — about your actual daily habits.
- **Target Audience:** General users, employees, remote workers, anyone who uses digital devices
- **Language:** English

## 2. Archetypes (Grade Bands)

| # | Archetype | Grade | Label | Description |
|---|-----------|-------|-------|-------------|
| 1 | Cyber Guardian | A | 🛡️ Cyber Guardian | Exemplary habits — fortress-level security |
| 2 | Security Conscious | B | 🔒 Security Conscious | Strong habits with room to grow |
| 3 | Casual Defender | C | ⚠️ Casual Defender | Knows basics but has gaps |
| 4 | At Risk | D | 🎯 At Risk | Significant security gaps |
| 5 | Vulnerable | F | 🚨 Vulnerable | Dangerously exposed — urgent action needed |

## 3. Categories (Dimensions)

| ID | Name | Icon | Weight | Description |
|----|------|------|--------|-------------|
| A | Passwords | 🔑 | 0.30 | Strong password habits, password managers, unique credentials |
| B | Two-Factor Auth | 🔐 | 0.25 | 2FA adoption and practices across accounts |
| C | Phishing Awareness | 🎣 | 0.25 | Ability to spot and handle phishing/social engineering |
| D | Device Security | 📱 | 0.20 | Updates, locking, encryption, backups, network safety |

**Weight validation:** 0.30 + 0.25 + 0.25 + 0.20 = 1.00 ✅

## 4. Questions

### Category A: Passwords (Weight: 30%)
| ID | Text |
|----|------|
| A1 | I use a password manager to store and generate strong, unique passwords for every account |
| A2 | I create passwords that are at least 12 characters with a mix of letters, numbers, and symbols |
| A3 | I never reuse passwords across different websites or services — every account has its own unique password |
| A4 | I change my passwords immediately if I suspect an account has been compromised |
| A5 | I regularly audit my passwords and update any that are weak, old, or exposed in data breaches |

### Category B: Two-Factor Authentication (Weight: 25%)
| ID | Text |
|----|------|
| B1 | I enable two-factor authentication on every online account that supports it |
| B2 | I use an authenticator app (like Google Authenticator, Authy, or Microsoft Authenticator) rather than SMS for 2FA |
| B3 | I store backup codes safely for my 2FA-enabled accounts in case I lose access to my authenticator device |
| B4 | I use hardware security keys (like YubiKey) or passkeys for my most important accounts (email, banking, crypto) |
| B5 | I understand the security differences between SMS-based 2FA, app-based TOTP, and hardware security keys |

### Category C: Phishing Awareness (Weight: 25%)
| ID | Text |
|----|------|
| C1 | I carefully check email sender addresses before clicking any links or opening attachments |
| C2 | I can identify common phishing signs — urgency pressure, poor grammar, mismatched URLs, unexpected attachments |
| C3 | I hover over links to preview the real URL before clicking them, rather than clicking blindly |
| C4 | I report suspicious emails to my organization's security team instead of deleting or ignoring them |
| C5 | I never enter my credentials on a page I reached through a link in an email, text message, or social media DM |

### Category D: Device Security (Weight: 20%)
| ID | Text |
|----|------|
| D1 | I install operating system and software updates within 24 hours of release |
| D2 | I automatically lock my computer and phone whenever I step away from them |
| D3 | I use full-disk encryption (FileVault, BitLocker, or device encryption) on all my devices |
| D4 | I only connect to secure, trusted Wi-Fi networks — I never use open public Wi-Fi without a VPN |
| D5 | I regularly back up my important files using the 3-2-1 rule (3 copies, 2 media types, 1 offsite) |

**Scale:** 1 (Never) → 5 (Always)

## 5. Grade Bands

| Min% | Grade | Label | Description | Security Posture | Color |
|------|-------|-------|-------------|------------------|-------|
| 85 | A | 🛡️ Cyber Guardian | Exemplary cybersecurity habits. You treat security as a daily practice, not an afterthought. Your accounts are well-protected, you spot threats instinctively, and your devices are hardened. Maintain your vigilance — cybersecurity is a marathon, not a sprint. Share your knowledge with friends and family who are less security-aware. | Guardian | `#10b981` |
| 70 | B | 🔒 Security Conscious | Solid security habits with clear strengths. You're aware of the main threats and take reasonable precautions. The gap to Guardian level is consistency — make sure 2FA is enabled everywhere, update devices promptly, and consider adding a password manager if you haven't already. | Conscious | `#3b82f6` |
| 55 | C | ⚠️ Casual Defender | You know the basics of cybersecurity but have notable gaps in practice. Passwords may be reused, 2FA is used inconsistently, or you're not always careful about phishing. Start with one change: enable a password manager and 2FA on your email — it's the single highest-impact step you can take. | Casual | `#f59e0b` |
| 40 | D | 🎯 At Risk | Your cybersecurity habits have significant gaps that leave you exposed. Weak passwords, no 2FA, or difficulty spotting phishing make you a target. Don't panic — start with the basics: use a password manager, enable 2FA on email, and install updates promptly. These three changes eliminate 80% of common attack vectors. | At Risk | `#ef4444` |
| 0 | F | 🚨 Vulnerable | Your digital life is dangerously exposed. You likely reuse passwords, rarely use 2FA, and may have fallen for phishing before. The good news: even basic improvements will dramatically reduce your risk. Start today: 1) Install a password manager, 2) Turn on 2FA for your email, 3) Update all your devices. Do these this week. | Vulnerable | `#dc2626` |

## 6. Category Recommendations

### Category A: Passwords
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your password habits are putting all your accounts at risk. Reusing passwords is the #1 way accounts get compromised. Install a password manager today — Bitwarden or 1Password — and start generating unique, strong passwords for every account. Change your email password first, then work through your most important accounts. |
| 70 | You have some good password habits but room to improve. Make sure every single account has a unique password — no exceptions. Audit your existing passwords for any that are reused or weak using your password manager's built-in health check tool. |
| 100 | Excellent password hygiene. You understand that unique, strong passwords are the foundation of digital security. Keep using your password manager consistently and stay vigilant about credential leaks — enable breach monitoring if your password manager supports it. |

### Category B: Two-Factor Authentication
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're missing the single most effective account protection available. Enable 2FA on your email first, then your banking, social media, and work accounts. Use an authenticator app (not SMS) for the best security. SMS 2FA is better than nothing, but app-based TOTP is significantly more secure against SIM-swapping attacks. |
| 70 | You use 2FA on some accounts but not consistently. Enable it everywhere it's offered — especially on email, banking, social media, and crypto/exchange accounts. Consider upgrading to hardware security keys (YubiKey) for your most critical accounts. Store backup codes in a safe place. |
| 100 | Outstanding 2FA adoption. You use authenticator apps or hardware keys and have backup codes stored safely. You understand that 2FA is not optional — it's table stakes for digital safety. Stay updated on new authentication methods like passkeys. |

### Category C: Phishing Awareness
| Max Score | Recommendation |
|-----------|---------------|
| 40 | You're vulnerable to phishing — the most common attack vector used by hackers. Slow down before clicking any link or opening any attachment. Check the sender's email address carefully — scammers often use lookalike domains. When in doubt, navigate to the website directly by typing the URL yourself. Remember: urgency is ALWAYS a red flag. |
| 70 | You have some phishing awareness but need sharper instincts. Practice "verify before trust" — always check the real URL behind links by hovering over them, and be skeptical of unexpected emails even from known contacts. Consider taking a free phishing awareness training online to sharpen your detection skills. |
| 100 | You have strong phishing detection skills. Your cautious approach to unsolicited messages is your best defense. Keep sharing these habits with colleagues and family — social engineering targets the weakest link in the security chain, and you can help strengthen it. |

### Category D: Device Security
| Max Score | Recommendation |
|-----------|---------------|
| 40 | Your devices are your weakest security layer. Start with these four changes: 1) Turn on automatic updates on all devices, 2) Enable auto-lock when idle for under 5 minutes, 3) Turn on full-disk encryption, 4) Never use open public Wi-Fi without a VPN. These changes close the most common device-level vulnerabilities. |
| 70 | You have reasonable device security but gaps remain. Make sure auto-updates are enabled for ALL devices (including your phone and router firmware). Confirm full-disk encryption is active on every device. Use a VPN on any untrusted network. Implement the 3-2-1 backup rule if you haven't already. |
| 100 | Your device security is excellent. You update promptly, lock devices automatically, encrypt all data, and use networks wisely. Keep monitoring for new firmware updates and security patches. Consider advanced measures like DNS filtering (NextDNS, Cloudflare Gateway) for an extra layer of protection. |

## 7. Validation

### Perfect Score Test
- All questions → 5
- Expected grade: A (🛡️ Cyber Guardian)
- Expected score: 100

### Worst Score Test
- All questions → 1
- Expected grade: F (🚨 Vulnerable)
- Expected score: 0 (since score = sum/(max*5)*100 = 20/100*100 = 20... wait let me recalculate)

Wait, let me recalculate. The scoring formula: `total = Σ(cat_pct × weight)` where `cat_pct = sum(answers) / (numQ × 5) × 100`.

For perfect: each category has 5 questions, each answered 5. So sum=25, max=25. cat_pct = 25/25*100 = 100%. total = 100*0.30 + 100*0.25 + 100*0.25 + 100*0.20 = 30+25+25+20 = 100. Grade A. ✅

For worst: each category sum=5, max=25. cat_pct = 5/25*100 = 20%. total = 20*0.30 + 20*0.25 + 20*0.25 + 20*0.20 = 6+5+5+4 = 20. Grade F (min 0). ✅

For mixed (all 3s): each category sum=15, max=25. cat_pct = 15/25*100 = 60%. total = 60*0.30 + 60*0.25 + 60*0.25 + 60*0.20 = 18+15+15+12 = 60. Grade C (55-69). ✅

### Edge Case Test
- Mix of 3s and 4s ~ 70 score → Grade B
- Verifies middle bands work

## 8. Competitor Analysis

- **Existing platform tests:** No cybersecurity or security hygiene test exists on the platform
- **Existing online quizzes:** Several basic cybersecurity quizzes exist (DART Tech, Outfoxm, NIST's STOP.THINK.CONNECT) but they're simple knowledge checks (7-10 questions, right/wrong answers), not behavioral self-assessments with graded results and personalized recommendations
- **How ours differs:** This is a behavioral self-assessment across 4 key dimensions, not a knowledge quiz. Users rate their actual habits, not their knowledge. Results include category-specific recommendations, grade bands with actionable advice, and a holistic "Security Posture" score.
- **Decision:** Proceed ✅

## 9. Visual Identity

- **Progress bar gradient:** `var(--blue), var(--indigo), var(--green)` — protection → vigilance → resilience
- **Results card gradient:** `#111827 → #162835` (slightly darker blue tint)
- **4th stat label:** "Security Posture"
- **selected-5 color:** Default green `var(--green)` — cybersecurity is about green = safe
- **Nav bar:** Default — "📋 Self-Assessment"
