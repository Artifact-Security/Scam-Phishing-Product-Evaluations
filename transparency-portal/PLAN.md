# Artifact Security Transparency Portal - Plan & Architecture

## Executive Summary

This document outlines a **Transparency Portal** system designed to showcase the complete journey of security test data—from raw results to final reports—while documenting all communications between Artifact Security and security vendors. The goal is to build trust through radical transparency in the feedback and evaluation process.

---

## 🎯 Core Objectives

1. **Data Journey Visualization**: Show how raw test data transforms into final published reports
2. **Communication Transparency**: Document and display all vendor communications (redacted as needed)
3. **Audit Trail**: Provide timestamped evidence of the entire testing and feedback process
4. **Easy Access**: Simple, visual interface hosted on GitHub Pages (free, reliable)

---

## 🏗️ Architecture Overview

### Option A: Static Site with JSON Data (Recommended)
**Pros**: Free hosting on GitHub Pages, version-controlled, easy to update, no backend needed
**Tech Stack**: HTML, CSS, JavaScript, JSON data files

```
transparency-portal/
├── index.html              # Main portal entry
├── css/
│   └── styles.css          # Modern, clean styling
├── js/
│   └── app.js              # Interactive functionality
├── data/
│   ├── evaluations/        # Per-evaluation metadata
│   │   └── 2025-aug-sep-mcafee.json
│   ├── communications/     # Communication logs
│   │   └── 2025-aug-sep-mcafee-comms.json
│   └── timeline/           # Data journey events
│       └── 2025-aug-sep-mcafee-timeline.json
├── assets/
│   └── images/             # Screenshots, evidence
└── README.md
```

### Option B: GitHub Issues/Discussions as Backend
**Pros**: Built-in threading, notifications, searchable
**Use Case**: For ongoing vendor communications

### Option C: Notion/Coda Embedded
**Pros**: Rich editing, easy updates
**Cons**: External dependency

---

## 📊 Data Journey Visualization

### The "Test Result Journey" Timeline

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        DATA JOURNEY TIMELINE                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐          │
│  │  RAW     │───▶│ INTERNAL │───▶│  VENDOR  │───▶│  FINAL   │          │
│  │  DATA    │    │  REVIEW  │    │ FEEDBACK │    │  REPORT  │          │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘          │
│       │               │               │               │                 │
│   Aug 15, 2025   Aug 20, 2025   Aug 25-Sep 5     Sep 10, 2025          │
│                                                                         │
│  • Test executed  • QA review    • Shared with    • Published          │
│  • 180 scenarios  • Anomalies     vendor          • Vendor response    │
│  • Raw results     flagged       • Discussion      included            │
│    captured       • Draft ready   • Corrections   • Final rating       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### Journey Stages

| Stage | Description | Evidence Provided |
|-------|-------------|-------------------|
| **1. Test Execution** | Raw testing against scenarios | Screenshots, logs, timestamps |
| **2. Internal Review** | QA and methodology checks | Review notes, anomaly flags |
| **3. Preliminary Results** | Draft results compiled | Spreadsheet version (hash) |
| **4. Vendor Notification** | Results shared with vendor | Email/communication log |
| **5. Feedback Period** | Vendor reviews and responds | All communications logged |
| **6. Dispute Resolution** | Any contested results addressed | Resolution documentation |
| **7. Final Publication** | Results published | Final spreadsheet, report |

---

## 💬 Communication Transparency

### Communication Log Structure

```json
{
  "evaluation_id": "2025-aug-sep-mcafee",
  "vendor": "McAfee",
  "communications": [
    {
      "id": "comm-001",
      "date": "2025-08-25T14:30:00Z",
      "direction": "outbound",
      "from": "Artifact Security",
      "to": "McAfee Product Team",
      "subject": "Preliminary Results - Scam Detector Evaluation",
      "type": "email",
      "summary": "Shared preliminary test results for review",
      "attachments": ["preliminary-results-v1.xlsx"],
      "public_notes": "Initial results shared for 14-day feedback window"
    },
    {
      "id": "comm-002", 
      "date": "2025-08-28T09:15:00Z",
      "direction": "inbound",
      "from": "McAfee Product Team",
      "to": "Artifact Security",
      "subject": "RE: Preliminary Results",
      "type": "email",
      "summary": "Vendor acknowledged receipt, requested clarification on scenarios B3-B5",
      "public_notes": "Vendor requested methodology details for specific scenarios"
    }
  ]
}
```

### What to Display vs. Redact

| Show | Redact |
|------|--------|
| Date/time of communication | Personal email addresses |
| Direction (inbound/outbound) | Internal strategy discussions |
| Subject/topic summary | Proprietary vendor info |
| Outcome/resolution | Personal identifiers |
| Number of exchanges | Confidential business terms |

---

## 🎨 Visual Design Principles

### 1. Timeline-First Interface
- Horizontal or vertical timeline as primary navigation
- Click stages to expand details
- Visual indicators for current status

### 2. Evidence Cards
- Each data point links to evidence
- Screenshots with timestamps
- Spreadsheet versions with hashes
- Communication summaries

### 3. Status Badges
```
🟢 Published    🟡 In Feedback    🔵 In Review    ⚪ Pending
```

### 4. Expandable Sections
- Summary view by default
- "Show Full Details" for deep-dive
- PDF export for formal documentation

---

## 🔧 Implementation Phases

### Phase 1: Static Portal MVP (This Implementation)
- [x] Plan and architecture
- [ ] HTML/CSS/JS portal
- [ ] Sample JSON data structure
- [ ] Timeline visualization
- [ ] Communication log display
- [ ] GitHub Pages deployment ready

### Phase 2: Enhanced Features
- [ ] Search and filter functionality
- [ ] PDF/print-friendly reports
- [ ] RSS feed for updates
- [ ] Email notification integration

### Phase 3: Advanced
- [ ] Interactive dispute resolution tracking
- [ ] Vendor portal access (read-only)
- [ ] API for automated data ingestion
- [ ] Blockchain-anchored evidence hashing

---

## 📁 File Naming Conventions

```
evaluations/
├── 2025-aug-sep-mcafee/
│   ├── metadata.json           # Evaluation overview
│   ├── timeline.json           # Journey events
│   ├── communications.json     # Vendor comms
│   ├── evidence/
│   │   ├── raw-results/       # Original test outputs
│   │   ├── screenshots/       # Visual evidence
│   │   └── versions/          # Spreadsheet versions
│   └── final/
│       └── published-report.xlsx
```

---

## 🔒 Trust Mechanisms

### 1. Git-Based Versioning
- Every change is tracked in Git history
- Tamper-evident through commit hashes
- Public audit trail via GitHub

### 2. File Integrity
- SHA-256 hashes for all evidence files
- Hashes recorded in timeline events
- Third parties can verify

### 3. Timestamps
- Git commit timestamps
- ISO 8601 formatted dates in JSON
- Optional: Signed timestamps via external service

---

## 🚀 Getting Started

1. Copy the `transparency-portal/` folder to your repository
2. Update `data/` files with your evaluation data
3. Enable GitHub Pages on the repository
4. Link from your main README

---

## Example URLs

After deployment:
- Main portal: `https://artifact-security.github.io/Scam-Phishing-Product-Evaluations/transparency-portal/`
- Specific evaluation: `...#evaluation=2025-aug-sep-mcafee`
- Timeline view: `...#evaluation=2025-aug-sep-mcafee&view=timeline`

---

## Next Steps

1. Review this plan
2. Customize for your specific needs
3. Begin populating with real evaluation data
4. Consider vendor notification about the transparency initiative
