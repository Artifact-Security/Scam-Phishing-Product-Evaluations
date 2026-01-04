# Artifact Security Transparency Portal

A visual, interactive toolset for showcasing complete transparency in security product testing processes. This portal documents the full journey of test data—from raw results to published reports—including all vendor communications.

![Transparency Portal](https://img.shields.io/badge/Status-Active-green) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Purpose

Security testing must be transparent to build trust between testing labs and vendors. This portal provides:

1. **Data Journey Visualization** - See exactly how raw test data becomes final reports
2. **Communication Transparency** - All vendor communications documented and summarized
3. **Evidence Linking** - Every claim backed by timestamped, verifiable evidence
4. **Audit Trail** - Complete history tracked in Git for tamper-evident records

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. Copy the `transparency-portal/` folder to your existing repository
2. Enable GitHub Pages in repository settings
3. Access at `https://your-org.github.io/your-repo/transparency-portal/`

### Option 2: Local Development

```bash
# Clone and navigate
cd transparency-portal

# Serve locally (Python 3)
python -m http.server 8000

# Or use any static file server
npx serve .
```

Open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
transparency-portal/
├── index.html              # Main portal page
├── css/
│   └── styles.css          # Modern, responsive styling
├── js/
│   └── app.js              # Interactive functionality
├── data/
│   ├── evaluations/        # Per-evaluation JSON files
│   │   └── 2025-aug-sep-mcafee.json
│   └── schema.json         # JSON schema for validation
├── PLAN.md                 # Detailed architecture plan
└── README.md               # This file
```

## 📊 Adding a New Evaluation

### Step 1: Create Evaluation JSON

Create a new file in `data/evaluations/` following this naming convention:
```
{year}-{period}-{vendor-slug}.json
```

Example: `2025-oct-nov-norton.json`

### Step 2: Follow the Schema

Use the template structure from `data/schema.json`. Key sections:

```json
{
  "id": "2025-oct-nov-norton",
  "title": "Norton 360 Evaluation",
  "vendor": {
    "name": "Gen Digital",
    "product": "Norton 360"
  },
  "status": "published",
  "timeline": [...],      // Data journey events
  "communications": [...] // Vendor comms log
}
```

### Step 3: Add to JavaScript Data

For quick setup, add your evaluation to the `evaluationsData` object in `js/app.js`.

For production, modify the `loadEvaluationData()` function to fetch from JSON files.

## 📍 Timeline Stages

The data journey uses these standard stages:

| Stage | Icon | Description |
|-------|------|-------------|
| `setup` | ⚙️ | Test environment configuration |
| `execution` | 🔬 | Running test scenarios |
| `review` | 📋 | Internal QA review |
| `compilation` | 📊 | Compiling preliminary results |
| `vendor-outreach` | 📤 | Sharing results with vendor |
| `vendor-feedback` | 💬 | Vendor review period |
| `feedback-close` | ✅ | Feedback window ends |
| `publication` | 📢 | Final results published |

## 💬 Communication Types

Document all vendor communications:

| Direction | Icon | Description |
|-----------|------|-------------|
| `outbound` | 📤 | Lab → Vendor |
| `inbound` | 📥 | Vendor → Lab |
| `both` | 🔄 | Joint call/meeting |

### What to Include vs. Redact

✅ **Include:**
- Date/time of communication
- Subject/topic summary
- Key outcomes
- Number of exchanges
- Resolution status

❌ **Redact:**
- Personal email addresses
- Internal strategy discussions
- Proprietary vendor information
- Confidential business terms

## 🔒 Trust Mechanisms

### Git-Based Versioning
Every change is tracked in Git history. The commit hash provides a tamper-evident seal.

### File Integrity Hashes
Include SHA-256 hashes for key evidence files:

```json
{
  "name": "Final Results",
  "hash": "sha256:a3f2c1e8b9d456..."
}
```

### ISO 8601 Timestamps
All dates use standard format for clarity and verification:
```
2025-08-25T14:30:00Z
```

## 🎨 Customization

### Branding
Edit `css/styles.css` to change:
- `--primary`: Main brand color
- Logo in `index.html`
- Footer links

### Adding New Features
The modular JavaScript structure makes extensions easy:
- Add new visualization types in `js/app.js`
- Create additional data sections in `index.html`

## 📱 Responsive Design

The portal is fully responsive:
- Desktop: Full timeline and grid views
- Tablet: Adapted layouts
- Mobile: Stacked, touch-friendly interface

## 🖨️ Print Support

Use browser print for PDF export. Print styles hide navigation and optimize layout.

## 🔗 Integration with Existing Repo

This portal is designed to complement your existing results structure:

```
Your-Repo/
├── 2025/
│   └── August-September/
│       ├── McAfee's Scam Detector/
│       │   ├── Results/
│       │   └── Configuration/
│       └── ...
├── transparency-portal/    # ← Add this folder
│   ├── index.html
│   └── ...
└── README.md
```

Link from your main README:
```markdown
## 🔍 Transparency Portal
View our complete testing process transparency records:
[Transparency Portal](./transparency-portal/)
```

## 📋 Example Workflow

1. **During Testing**: Document each step in your internal notes
2. **After QA Review**: Start building the timeline JSON
3. **After Vendor Feedback Period**: Complete communications log
4. **Before Publication**: 
   - Add final evidence hashes
   - Update portal with new evaluation
   - Commit to repository
5. **Publish**: Results and transparency record go live together

## 🤝 Contributing

Contributions welcome! Please:
1. Follow the existing code style
2. Test on multiple browsers
3. Ensure mobile responsiveness
4. Update documentation

## 📄 License

MIT License - See [LICENSE](../LICENSE) for details.

---

**Built with transparency in mind by [Artifact Security](https://www.artifactsecurity.co.uk)**
