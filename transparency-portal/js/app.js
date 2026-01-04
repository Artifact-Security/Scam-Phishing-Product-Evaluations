/**
 * Artifact Security Transparency Portal
 * Interactive JavaScript Application
 */

// ============================================
// Data Store - In production, load from JSON files
// ============================================

const evaluationsData = {
    "2025-aug-sep-mcafee": {
        id: "2025-aug-sep-mcafee",
        title: "McAfee Scam Detector Evaluation",
        vendor: "McAfee",
        period: "August-September 2025",
        status: "published",
        scenarios: 180,
        communications: 8,
        resultPath: "2025/August-September/McAfee's Scam Detector",
        timeline: [
            {
                date: "2025-08-01",
                title: "Test Environment Setup",
                description: "Configured test devices with McAfee Scam Detector. Verified product version and settings.",
                stage: "completed",
                evidence: ["config-screenshot.png", "version-info.txt"]
            },
            {
                date: "2025-08-05",
                title: "Test Execution - Phase 1",
                description: "Executed 90 phishing scenarios across 6 regional templates (A-F). All results captured with timestamps.",
                stage: "completed",
                evidence: ["phase1-raw-results.xlsx", "screenshots/"]
            },
            {
                date: "2025-08-12",
                title: "Test Execution - Phase 2",
                description: "Completed remaining 90 scenarios. Full test corpus now complete.",
                stage: "completed",
                evidence: ["phase2-raw-results.xlsx", "screenshots/"]
            },
            {
                date: "2025-08-18",
                title: "Internal QA Review",
                description: "Quality assurance team reviewed all results. Flagged 3 edge cases for re-verification. All anomalies resolved.",
                stage: "completed",
                evidence: ["qa-notes.md", "retest-log.txt"]
            },
            {
                date: "2025-08-22",
                title: "Preliminary Results Compiled",
                description: "Draft results spreadsheet prepared with all test outcomes, detection rates, and methodology notes.",
                stage: "completed",
                evidence: ["preliminary-results-v1.xlsx"]
            },
            {
                date: "2025-08-25",
                title: "Results Shared with Vendor",
                description: "Preliminary results sent to McAfee product team for 14-day feedback period.",
                stage: "completed",
                evidence: ["vendor-notification-email.pdf"]
            },
            {
                date: "2025-08-28",
                title: "Vendor Feedback Received",
                description: "McAfee acknowledged results and requested clarification on scenarios B3-B5 methodology.",
                stage: "completed",
                evidence: []
            },
            {
                date: "2025-09-02",
                title: "Clarifications Provided",
                description: "Responded with detailed methodology explanation. No changes to results required.",
                stage: "completed",
                evidence: ["methodology-clarification.pdf"]
            },
            {
                date: "2025-09-08",
                title: "Feedback Period Closed",
                description: "14-day feedback window completed. Vendor confirmed no further disputes.",
                stage: "completed",
                evidence: []
            },
            {
                date: "2025-09-10",
                title: "Final Results Published",
                description: "Results published to GitHub repository with all supporting evidence and vendor response included.",
                stage: "completed",
                evidence: ["McAfee Results - Scam & Phishing August 2025.xlsx"]
            }
        ],
        communications: [
            {
                id: "comm-001",
                date: "2025-08-25",
                direction: "outbound",
                from: "Artifact Security",
                to: "McAfee Product Team",
                subject: "Preliminary Results - Scam Detector Evaluation Aug 2025",
                type: "email",
                summary: "Shared preliminary test results covering 180 phishing scenarios across 6 regional templates. Invited feedback within 14-day window."
            },
            {
                id: "comm-002",
                date: "2025-08-28",
                direction: "inbound",
                from: "McAfee Product Team",
                to: "Artifact Security",
                subject: "RE: Preliminary Results - Scam Detector Evaluation",
                type: "email",
                summary: "Vendor acknowledged receipt of results. Requested clarification on methodology for scenarios B3, B4, and B5 where detection differed from internal testing."
            },
            {
                id: "comm-003",
                date: "2025-09-02",
                direction: "outbound",
                from: "Artifact Security",
                to: "McAfee Product Team",
                subject: "RE: Methodology Clarification - Scenarios B3-B5",
                type: "email",
                summary: "Provided detailed methodology documentation including test timing, network conditions, and exact template versions used. Confirmed testing followed published methodology."
            },
            {
                id: "comm-004",
                date: "2025-09-05",
                direction: "inbound",
                from: "McAfee Product Team",
                to: "Artifact Security",
                subject: "RE: Methodology Clarification Accepted",
                type: "email",
                summary: "Vendor accepted methodology explanation. Noted that timing differences may account for variance with internal results. No changes requested."
            },
            {
                id: "comm-005",
                date: "2025-09-08",
                direction: "outbound",
                from: "Artifact Security",
                to: "McAfee Product Team",
                subject: "Feedback Period Closing - Final Confirmation",
                type: "email",
                summary: "Notified vendor that 14-day feedback period concluding. Requested final confirmation of no outstanding disputes."
            },
            {
                id: "comm-006",
                date: "2025-09-08",
                direction: "inbound",
                from: "McAfee Product Team",
                to: "Artifact Security",
                subject: "RE: Confirmation - No Further Feedback",
                type: "email",
                summary: "Vendor confirmed no additional feedback or disputes. Approved publication of results."
            }
        ],
        evidence: [
            { name: "Final Results Spreadsheet", type: "xlsx", hash: "sha256:a3f2c1..." },
            { name: "Test Configuration", type: "folder", hash: null },
            { name: "Template A Screenshots", type: "folder", hash: null },
            { name: "Template B Screenshots", type: "folder", hash: null },
            { name: "Methodology Document", type: "pdf", hash: "sha256:7b8e2d..." }
        ]
    },
    "2025-aug-sep-norton": {
        id: "2025-aug-sep-norton",
        title: "Norton 360 & Genie AI Evaluation",
        vendor: "Gen Digital (Norton)",
        period: "August-September 2025",
        status: "published",
        scenarios: 180,
        communications: 5,
        resultPath: "2025/August-September/GenDigital - Norton 360 & Genie AI Scam Protection",
        timeline: [
            {
                date: "2025-08-01",
                title: "Test Environment Setup",
                description: "Configured test devices with Norton 360 and Genie AI Scam Protection.",
                stage: "completed",
                evidence: ["config-screenshot.png"]
            },
            {
                date: "2025-08-05",
                title: "Test Execution - Phase 1",
                description: "Executed first 90 phishing scenarios.",
                stage: "completed",
                evidence: ["phase1-results.xlsx"]
            },
            {
                date: "2025-08-12",
                title: "Test Execution - Phase 2",
                description: "Completed all 180 scenarios.",
                stage: "completed",
                evidence: ["phase2-results.xlsx"]
            },
            {
                date: "2025-08-20",
                title: "Internal QA Review",
                description: "Quality assurance completed. No anomalies detected.",
                stage: "completed",
                evidence: ["qa-signoff.pdf"]
            },
            {
                date: "2025-08-25",
                title: "Results Shared with Vendor",
                description: "Preliminary results sent to Gen Digital for review.",
                stage: "completed",
                evidence: []
            },
            {
                date: "2025-09-01",
                title: "Vendor Acknowledged",
                description: "Gen Digital confirmed receipt. No clarifications requested.",
                stage: "completed",
                evidence: []
            },
            {
                date: "2025-09-10",
                title: "Final Results Published",
                description: "Results published with full transparency.",
                stage: "completed",
                evidence: ["final-results.xlsx"]
            }
        ],
        communications: [
            {
                id: "comm-001",
                date: "2025-08-25",
                direction: "outbound",
                from: "Artifact Security",
                to: "Gen Digital Product Team",
                subject: "Preliminary Results - Norton 360 & Genie AI Evaluation",
                type: "email",
                summary: "Shared preliminary results for 180 scenarios. Invited feedback within standard 14-day window."
            },
            {
                id: "comm-002",
                date: "2025-09-01",
                direction: "inbound",
                from: "Gen Digital Product Team",
                to: "Artifact Security",
                subject: "RE: Preliminary Results Acknowledged",
                type: "email",
                summary: "Vendor acknowledged receipt. Thanked for thorough testing. No disputes raised."
            },
            {
                id: "comm-003",
                date: "2025-09-08",
                direction: "outbound",
                from: "Artifact Security",
                to: "Gen Digital Product Team",
                subject: "Feedback Period Closing",
                type: "email",
                summary: "Notified vendor of feedback period end. Confirmed no changes requested."
            }
        ],
        evidence: [
            { name: "Final Results Spreadsheet", type: "xlsx", hash: "sha256:b4c3d2..." },
            { name: "Test Configuration", type: "folder", hash: null },
            { name: "All Screenshots", type: "folder", hash: null }
        ]
    },
    "2025-aug-sep-bitdefender": {
        id: "2025-aug-sep-bitdefender",
        title: "Bitdefender Premium Security & Scam Copilot",
        vendor: "Bitdefender",
        period: "August-September 2025",
        status: "published",
        scenarios: 180,
        communications: 6,
        resultPath: "2025/August-September/Bitdefender Premium Security & Bitdefender Scam Copilot",
        timeline: [
            {
                date: "2025-08-01",
                title: "Test Environment Setup",
                description: "Configured Bitdefender Premium Security with Scam Copilot AI feature enabled.",
                stage: "completed",
                evidence: ["config.png"]
            },
            {
                date: "2025-08-06",
                title: "Test Execution - Phase 1",
                description: "Completed first phase of 90 phishing scenarios.",
                stage: "completed",
                evidence: ["phase1-results.xlsx"]
            },
            {
                date: "2025-08-13",
                title: "Test Execution - Phase 2",
                description: "All 180 scenarios completed with AI assistant evaluation.",
                stage: "completed",
                evidence: ["phase2-results.xlsx", "ai-responses/"]
            },
            {
                date: "2025-08-19",
                title: "Internal QA Review",
                description: "QA review completed. Special attention to AI assistant accuracy metrics.",
                stage: "completed",
                evidence: ["qa-notes.md"]
            },
            {
                date: "2025-08-25",
                title: "Results Shared with Vendor",
                description: "Preliminary results including AI performance metrics sent to Bitdefender.",
                stage: "completed",
                evidence: []
            },
            {
                date: "2025-08-30",
                title: "Vendor Technical Discussion",
                description: "Call with Bitdefender to discuss AI evaluation methodology. Mutual understanding reached.",
                stage: "completed",
                evidence: ["call-notes.md"]
            },
            {
                date: "2025-09-10",
                title: "Final Results Published",
                description: "Complete results published with AI performance breakdown.",
                stage: "completed",
                evidence: ["final-results.xlsx"]
            }
        ],
        communications: [
            {
                id: "comm-001",
                date: "2025-08-25",
                direction: "outbound",
                from: "Artifact Security",
                to: "Bitdefender Product Team",
                subject: "Preliminary Results - Premium Security & Scam Copilot",
                type: "email",
                summary: "Shared comprehensive results including traditional detection and AI copilot performance."
            },
            {
                id: "comm-002",
                date: "2025-08-27",
                direction: "inbound",
                from: "Bitdefender Product Team",
                to: "Artifact Security",
                subject: "RE: Request for Technical Discussion",
                type: "email",
                summary: "Vendor requested call to discuss AI evaluation methodology in detail."
            },
            {
                id: "comm-003",
                date: "2025-08-30",
                direction: "both",
                from: "Joint Call",
                to: "Joint Call",
                subject: "Technical Discussion - AI Methodology",
                type: "call",
                summary: "45-minute call discussing how Scam Copilot AI responses were evaluated. Agreed on fair assessment criteria."
            },
            {
                id: "comm-004",
                date: "2025-09-05",
                direction: "inbound",
                from: "Bitdefender Product Team",
                to: "Artifact Security",
                subject: "Feedback Complete",
                type: "email",
                summary: "Vendor confirmed satisfaction with methodology and results accuracy."
            }
        ],
        evidence: [
            { name: "Final Results Spreadsheet", type: "xlsx", hash: "sha256:c5d4e3..." },
            { name: "AI Response Screenshots", type: "folder", hash: null },
            { name: "Phishing Results Screenshots", type: "folder", hash: null },
            { name: "Configuration Files", type: "folder", hash: null }
        ]
    }
};

// ============================================
// Application State
// ============================================

let currentEvaluation = null;

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    handleRouting();
});

function initializeApp() {
    renderEvaluationCards();
    updateStats();
}

function handleRouting() {
    const hash = window.location.hash;
    if (hash.includes('evaluation=')) {
        const evalId = hash.split('evaluation=')[1].split('&')[0];
        if (evaluationsData[evalId]) {
            showEvaluationDetail(evalId);
        }
    }
}

// ============================================
// Rendering Functions
// ============================================

function renderEvaluationCards() {
    const grid = document.getElementById('evaluation-grid');
    if (!grid) return;

    grid.innerHTML = Object.values(evaluationsData).map(evaluation => `
        <div class="evaluation-card" onclick="showEvaluationDetail('${evaluation.id}')">
            <div class="evaluation-card-header">
                <div>
                    <h3>${evaluation.title}</h3>
                    <div class="vendor">${evaluation.vendor}</div>
                </div>
                <span class="badge badge-${evaluation.status}">${formatStatus(evaluation.status)}</span>
            </div>
            <p style="color: var(--gray-600); font-size: 0.9rem; margin-top: 0.5rem;">
                ${evaluation.period}
            </p>
            <div class="evaluation-stats">
                <div class="eval-stat">
                    <span class="eval-stat-value">${evaluation.scenarios}</span>
                    <span class="eval-stat-label"> scenarios</span>
                </div>
                <div class="eval-stat">
                    <span class="eval-stat-value">${evaluation.timeline.length}</span>
                    <span class="eval-stat-label"> journey steps</span>
                </div>
                <div class="eval-stat">
                    <span class="eval-stat-value">${evaluation.communications.length}</span>
                    <span class="eval-stat-label"> communications</span>
                </div>
            </div>
            <div class="evaluation-card-footer">
                <span>View Full Transparency Record</span>
                <span>→</span>
            </div>
        </div>
    `).join('');
}

function showEvaluationDetail(evalId) {
    currentEvaluation = evaluationsData[evalId];
    if (!currentEvaluation) return;

    // Update URL
    window.location.hash = `evaluation=${evalId}`;

    // Hide evaluations section, show detail
    document.getElementById('evaluations').style.display = 'none';
    document.querySelector('.how-it-works').style.display = 'none';
    document.querySelector('.hero').style.display = 'none';
    document.getElementById('evaluation-detail').style.display = 'block';

    // Render detail content
    renderDetailHeader();
    renderTimeline();
    renderCommunications();
    renderEvidence();

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeEvaluationDetail() {
    window.location.hash = '';
    document.getElementById('evaluations').style.display = 'block';
    document.querySelector('.how-it-works').style.display = 'block';
    document.querySelector('.hero').style.display = 'block';
    document.getElementById('evaluation-detail').style.display = 'none';
    currentEvaluation = null;
}

function renderDetailHeader() {
    document.getElementById('detail-title').textContent = currentEvaluation.title;
    document.getElementById('detail-date').textContent = currentEvaluation.period;
    
    const statusBadge = document.getElementById('detail-status');
    statusBadge.textContent = formatStatus(currentEvaluation.status);
    statusBadge.className = `badge badge-${currentEvaluation.status}`;
}

function renderTimeline() {
    const container = document.getElementById('timeline-container');
    
    container.innerHTML = currentEvaluation.timeline.map((event, index) => `
        <div class="timeline-event">
            <div class="timeline-dot ${event.stage}"></div>
            <div class="timeline-content">
                <div class="timeline-date">${formatDate(event.date)}</div>
                <div class="timeline-title">${event.title}</div>
                <div class="timeline-description">${event.description}</div>
                ${event.evidence.length > 0 ? `
                    <div class="timeline-evidence">
                        ${event.evidence.map(e => `
                            <a href="#" class="evidence-link" onclick="event.preventDefault();">
                                📎 ${e}
                            </a>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function renderCommunications() {
    const container = document.getElementById('communications-container');
    
    container.innerHTML = currentEvaluation.communications.map(comm => `
        <div class="comm-item">
            <div class="comm-direction ${comm.direction}">
                ${comm.direction === 'outbound' ? '📤' : comm.direction === 'inbound' ? '📥' : '🔄'}
            </div>
            <div class="comm-content">
                <div class="comm-header">
                    <div class="comm-parties">
                        <strong>${comm.from}</strong> → ${comm.to}
                    </div>
                    <div class="comm-date">${formatDate(comm.date)}</div>
                </div>
                <div class="comm-subject">${comm.subject}</div>
                <div class="comm-summary">${comm.summary}</div>
                <span class="comm-type">${comm.type}</span>
            </div>
        </div>
    `).join('');
}

function renderEvidence() {
    const container = document.getElementById('evidence-container');
    
    container.innerHTML = currentEvaluation.evidence.map(item => `
        <div class="evidence-item">
            <div class="evidence-icon">${getEvidenceIcon(item.type)}</div>
            <div class="evidence-name">${item.name}</div>
            ${item.hash ? `<div class="evidence-hash">${item.hash}</div>` : ''}
        </div>
    `).join('');
}

// ============================================
// Utility Functions
// ============================================

function formatStatus(status) {
    const statusMap = {
        'published': 'Published',
        'in-progress': 'In Progress',
        'pending': 'Pending'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function getEvidenceIcon(type) {
    const icons = {
        'xlsx': '📊',
        'pdf': '📄',
        'folder': '📁',
        'png': '🖼️',
        'txt': '📝'
    };
    return icons[type] || '📎';
}

function updateStats() {
    const evaluations = Object.values(evaluationsData);
    const totalScenarios = evaluations.reduce((sum, e) => sum + e.scenarios, 0);
    const totalVendors = new Set(evaluations.map(e => e.vendor)).size;
    
    document.getElementById('total-evaluations').textContent = evaluations.length;
    document.getElementById('total-scenarios').textContent = totalScenarios + '+';
    document.getElementById('total-vendors').textContent = totalVendors;
}

// ============================================
// Data Loading (for production use with JSON files)
// ============================================

async function loadEvaluationData(evalId) {
    try {
        const response = await fetch(`data/evaluations/${evalId}.json`);
        if (response.ok) {
            return await response.json();
        }
    } catch (error) {
        console.log('Using embedded data');
    }
    return evaluationsData[evalId];
}

// ============================================
// Export Functions for External Use
// ============================================

window.showEvaluationDetail = showEvaluationDetail;
window.closeEvaluationDetail = closeEvaluationDetail;
