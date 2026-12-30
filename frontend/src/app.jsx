import React, { useState } from "react";
import {
  saveBrief as saveBriefToApi,
  getBriefs,
  checkBackend,
  deleteBrief
} from "./services/api.js";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Settings,
  Plus,
  Search,
  Bell,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  CircleHelp,
  Copy,
  Download,
  ChevronRight,
  Clock3,
  Target,
  ShieldCheck,
  Menu,
  X,
  ClipboardList,
  MessageSquareText,
  FileCheck2,
  Trash2
} from "lucide-react";

import {
  sampleRequest,
  analyzeRequest,
  generateMilestones
} from "./data/sample.js";

export default function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [savedBriefs, setSavedBriefs] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [activePage, setActivePage] = useState("Overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");
 
 
  //const [savedBriefs, setSavedBriefs] = useState([]);

  const handleDeleteBrief = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this brief?"
  );

  if (!confirmDelete) return;

  try {
    await deleteBrief(id);

    setSavedBriefs((previous) =>
      previous.filter(
        (brief) => String(brief.id) !== String(id)
      )
    );

    showNotice("Brief deleted successfully!");
  } catch (error) {
    console.error("Delete brief error:", error);
    showNotice(error.message || "Could not delete brief.");
  }
};


  const loadSavedBriefs = async () => {
  const briefs = await getBriefs();

  const formattedBriefs = briefs.map((brief) => ({
    id: brief.id,
    title: brief.title,
    request: brief.original_request,
    result: {
      originalRequest: brief.original_request,
      confirmed: brief.confirmed || [],
      unclear: brief.unclear || [],
      missing: brief.missing || [],
      questions: brief.questions || [],
      deliverables: brief.deliverables || [],
      score: brief.clarity_score || 0,
      projectRisks: brief.project_risks || [],
      acceptanceCriteria: brief.acceptance_criteria || []
    },
    date: new Date(brief.created_at).toLocaleDateString()
  }));

  setSavedBriefs(formattedBriefs);
};

  
  const [briefTitle, setBriefTitle] = useState("Untitled project brief");


React.useEffect(() => {
  async function initializeBackend() {
    try {
      await checkBackend();
      setBackendStatus("Connected");

      await loadSavedBriefs();

    } catch (error) {
      console.error("Backend connection error:", error);
      setBackendStatus("Disconnected");
      showNotice(error.message || "Backend connection failed.");
    }
  }

  initializeBackend();
}, []);



  function showNotice(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2500);
  }

  function handleAnalyze() {
    if (!request.trim()) {
      showNotice("Please enter a project request first.");
      return;
    }

    const analysis = analyzeRequest(request);

const savedMilestones = localStorage.getItem(
  `briefready_milestones_${analysis.originalRequest}`
);

if (savedMilestones) {
  try {
    setMilestones(JSON.parse(savedMilestones));
  } catch (error) {
    setMilestones(generateMilestones(analysis.deliverables));
  }
} else {
  setMilestones(generateMilestones(analysis.deliverables));
}

setResult(analysis);
setActivePage("Overview");
  }

  function loadSample() {
    setRequest(sampleRequest);
    setResult(null);
  }

async function handleSaveBrief() {
  if (!result) {
    showNotice("Please analyze a request first.");
    return;
  }

  try {
    await saveBriefToApi({
     
      title: briefTitle || "Untitled Brief",
      original_request: result.originalRequest,
      confirmed: result.confirmed,
      unclear: result.unclear,
      missing: result.missing,
      questions: result.questions,
      deliverables: result.deliverables,
      clarity_score: result.score,
      project_risks: result.projectRisks || [],
      acceptance_criteria: result.acceptanceCriteria || [],
    });

    const briefs = await getBriefs();

    const formattedBriefs = briefs.map((brief) => ({
      id: brief.id,
      title: brief.title,
      request: brief.original_request,
      result: {
        originalRequest: brief.original_request,
        confirmed: brief.confirmed || [],
        unclear: brief.unclear || [],
        missing: brief.missing || [],
        questions: brief.questions || [],
        deliverables: brief.deliverables || [],
        score: brief.clarity_score || 0,
        projectRisks: brief.project_risks || [],
        acceptanceCriteria: brief.acceptance_criteria || []
      },
      date: new Date(brief.created_at).toLocaleDateString()
    }));

    setSavedBriefs(formattedBriefs);
    showNotice("Project brief saved successfully.");
  } catch (error) {
    console.error("Save error:", error);
    showNotice(error.message || "Could not save brief.");
  }
}


  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Copied to clipboard.");
    } catch {
      showNotice("Clipboard access unavailable.");
    }
  }

  function copyBrief() {
    if (!result) return;

    const text = `
BRIEFREADY — PROJECT BRIEF
${briefTitle}

ORIGINAL REQUEST
${result.originalRequest}

CONFIRMED REQUIREMENTS
${result.confirmed.map((item) => `- ${item.title}: ${item.description} | Evidence: "${item.evidence}"`).join("\n")}

UNCLEAR REQUIREMENTS
${result.unclear.map((item) => `- ${item.title}: ${item.description}`).join("\n")}

MISSING INFORMATION
${result.missing.map((item) => `- ${item.title}: ${item.description}`).join("\n")}

CLIENT QUESTIONS
${result.questions.map((item, index) => `${index + 1}. ${item}`).join("\n")}

DELIVERABLES
${result.deliverables.map((item) => `- ${item}`).join("\n")}

CLARITY SCORE: ${result.score}%
`;

    copyText(text);
  }

  function exportBrief() {
    if (!result) return;

    const content = `
BRIEFREADY — PROJECT BRIEF
${briefTitle}

ORIGINAL REQUEST
${result.originalRequest}

CONFIRMED REQUIREMENTS
${result.confirmed.map((item) => `- ${item.title}: ${item.description}\n  Evidence: "${item.evidence}"`).join("\n")}

UNCLEAR REQUIREMENTS
${result.unclear.map((item) => `- ${item.title}: ${item.description}`).join("\n")}

MISSING INFORMATION
${result.missing.map((item) => `- ${item.title}: ${item.description}`).join("\n")}

CLIENT QUESTIONS
${result.questions.map((item, index) => `${index + 1}. ${item}`).join("\n")}

DELIVERABLES
${result.deliverables.map((item) => `- ${item}`).join("\n")}

CLARITY SCORE: ${result.score}%
`;

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "BriefReady-Project-Brief.txt";
    link.click();

    URL.revokeObjectURL(url);
    showNotice("Brief exported.");
  }

  function openSavedBrief(brief) {
    setBriefTitle(brief.title);
    setRequest(brief.request);
    setResult(brief.result);
    setActivePage("Overview");
  }

  const navigation = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "My Briefs", icon: FolderOpen },
    { label: "Templates", icon: FileText }
  ];

  return (
    <div className="app-shell">

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-symbol">
            <span>B</span>
          </div>

          <div>
            <h2>briefready<span>.</span></h2>
            <p>CLARITY BEFORE COMMITMENT</p>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                className={`nav-item ${activePage === item.label ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.label);
                  setMobileMenu(false);
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>

                {item.label === "My Briefs" && savedBriefs.length > 0 && (
                  <span className="nav-count">{savedBriefs.length}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-divider" />

        <div className="workspace-label">PREFERENCES</div>

        <button
          className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={18} />
            </div>

            <h3>Build with clarity.</h3>

            <p>
              Turn every vague idea into a clear project direction.
            </p>

            <span className="upgrade-link">
              Your clarity workspace
              <ArrowUpRight size={14} />
            </span>
          </div>

          <div className="profile">
            <div className="profile-avatar">PV</div>

            <div className="profile-details">
              <strong>My Workspace</strong>
              <span>Free workspace</span>
            </div>

            <Settings size={17} className="profile-settings" />
          </div>
        </div>
      </aside>

      <main className="main-area">

        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              Workspace
              <ChevronRight size={14} />
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <button className="icon-button">
              <Search size={18} />
            </button>

            <button className="icon-button notification-button">
              <Bell size={18} />
              <span />
            </button>

            <div className="topbar-avatar">PV</div>
          </div>
        </header>

        <div className="page-content">

          {activePage === "Overview" && (
            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <span className="eyebrow-line" />
                    YOUR PROJECT CLARITY STUDIO
                  </div>

                  <h1>
                    From vague ideas
                    <br />
                    to <span>clear direction.</span>
                  </h1>

                  <p>
                    Turn project requests into structured briefs.
                    Understand what is confirmed, what is unclear,
                    and what needs to be asked.
                  </p>
                </div>

                <div className="welcome-decoration">
                  <div className="decoration-ring ring-one" />
                  <div className="decoration-ring ring-two" />
                  <div className="decoration-center">
                    <Sparkles size={30} />
                  </div>
                  <span className="decoration-dot dot-one" />
                  <span className="decoration-dot dot-two" />
                </div>
              </section>

              <section className="workspace-heading">
                <div>
                  <h2>Project workspace</h2>
                  <p>Start by sharing what your client has requested.</p>
                </div>

                <div className="privacy-note">
                  <ShieldCheck size={15} />
                  Clarity starts here
                </div>
              </section>

              <section className="request-card">

                <div className="request-card-heading">
                  <div className="section-icon">
                    <MessageSquareText size={19} />
                  </div>

                  <div>
                    <h3>Original project request</h3>
                    <p>Paste the exact message received from your client.</p>
                  </div>

                  <span className="step-label">STEP 01</span>
                </div>

                <input
                  className="brief-title-input"
                  value={briefTitle}
                  onChange={(e) => setBriefTitle(e.target.value)}
                  placeholder="Give your project a name"
                  aria-label="Project brief title"
                />

                <textarea
                  className="request-textarea"
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  placeholder="Example: Build a modern website for my business. It should look premium and work well on phones..."
                />

                <div className="request-footer">
                  <span>
                    {request.length} characters
                  </span>

                  <button
                    className="sample-button"
                    onClick={loadSample}
                  >
                    <FileText size={15} />
                    Try sample request
                  </button>
                </div>

                <div className="analyze-row">
                  <div className="analyze-hint">
                    <Sparkles size={15} />
                    Discover the gaps before committing.
                  </div>

                  <button
                    className="analyze-button"
                    onClick={handleAnalyze}
                  >
                    Analyze request
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </section>

              {!result && (
                <section className="empty-insight">
                  <div className="empty-icon">
                    <Target size={23} />
                  </div>

                  <div>
                    <h3>Your clarity report will appear here.</h3>
                    <p>
                      Analyze a request to reveal confirmed requirements,
                      unclear details, missing information and client questions.
                    </p>
                  </div>

                  <ChevronRight size={20} />
                </section>
              )}

              {result && (
                <AnalysisDashboard
                  result={result}
                  milestones={milestones}
                  onCopy={copyBrief}
                  onExport={exportBrief}
                  onUpdateMilestones={setMilestones}
                  onSave={handleSaveBrief}
                  onNotice={showNotice}
                />
              )}
            </>
          )}

          {activePage === "My Briefs" && (
            <section className="secondary-page">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                YOUR WORKSPACE
              </div>

              <h1>My <span>Briefs.</span></h1>

              <p className="secondary-description">
                All your saved project briefs in one place.
              </p>

              {savedBriefs.length === 0 ? (
                <div className="empty-library">
                  <FolderOpen size={34} />
                  <h3>No saved briefs yet.</h3>
                  <p>
                    Analyze a project request and save your first brief.
                  </p>

                  <button
                    className="analyze-button"
                    onClick={() => setActivePage("Overview")}
                  >
                    Create a brief
                    <Plus size={16} />
                  </button>
                </div>
              ) : (
                <div className="saved-grid">
                  {savedBriefs.map((brief) => (
                    <div className="saved-card" key={brief.id}>
                      <div className="saved-card-top">
                        <div className="section-icon">
                          <FileCheck2 size={19} />
                        </div>

                        <button
                          className="delete-button"
                          onClick={() => handleDeleteBrief(brief.id)}
                          title="Delete brief"
                          aria-label={`Delete ${brief.title}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>

                      <h3>{brief.title}</h3>
                      <p>{brief.request.slice(0, 100)}...</p>

                      <div className="saved-card-bottom">
                        <span>{brief.date}</span>

                        <button onClick={() => openSavedBrief(brief)}>
                          Open brief
                          <ArrowUpRight size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activePage === "Templates" && (
            <section className="secondary-page">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                START WITH STRUCTURE
              </div>

              <h1>Project <span>templates.</span></h1>

              <p className="secondary-description">
                Use a sample request to explore how BriefReady
                turns different project ideas into clear briefs.
              </p>

              <div className="template-grid">
                {[
                  {
                    icon: "01",
                    title: "Business Website",
                    description: "A website for a small or growing business."
                  },
                  {
                    icon: "02",
                    title: "Mobile Application",
                    description: "A mobile app with features and user flows."
                  },
                  {
                    icon: "03",
                    title: "E-commerce Store",
                    description: "An online store with products and checkout."
                  }
                ].map((template) => (
                  <button
                    className="template-card"
                    key={template.icon}
                    onClick={() => {
                      setRequest(
                        `Build a ${template.title.toLowerCase()} for my business. It should look modern and be easy to use. I want all important features included. We can discuss the exact details later.`
                      );
                      setResult(null);
                      setActivePage("Overview");
                    }}
                  >
                    <span>{template.icon}</span>
                    <h3>{template.title}</h3>
                    <p>{template.description}</p>
                    <div>
                      Use template
                      <ArrowUpRight size={15} />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activePage === "Settings" && (
            <section className="secondary-page">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                PREFERENCES
              </div>

              <h1>Workspace <span>settings.</span></h1>

              <p className="secondary-description">
                Manage your local BriefReady workspace.
              </p>

              <div className="settings-card">
                <h3>Workspace information</h3>
                <p>BriefReady — Clarity Before Commitment</p>

                <div className="settings-row">
                  <span>Saved briefs</span>
                  <strong>{savedBriefs.length}</strong>
                </div>

                <div className="settings-row">
                  <span>Storage</span>
                  <strong>MySQL database</strong>
                </div>

                <div className="settings-row">
                  <span>Analysis engine</span>
                  <strong>Rule-based prototype</strong>
                </div>
              </div>
            </section>
          )}

        </div>

        <footer className="footer">
          <span>BRIEFREADY © 2026</span>
          <span>CLARITY BEFORE COMMITMENT.</span>
        </footer>
      </main>

      {notice && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {notice}
        </div>
      )}
    </div>
  );
}

function AnalysisDashboard({
  result,
  milestones,
  onCopy,
  onExport,
  onUpdateMilestones,
  onSave,
  onNotice
}) {
  const [checkedItems, setCheckedItems] = useState([]);
  const [customQuestions, setCustomQuestions] = useState(result.questions);

  const [completedMilestones, setCompletedMilestones] = useState([]);


  const [editingMilestoneId, setEditingMilestoneId] = useState(null);

  const [milestoneEdits, setMilestoneEdits] = useState({});

const toggleMilestone = (id) => {
  setCompletedMilestones((previous) =>
    previous.includes(id)
      ? previous.filter((item) => item !== id)
      : [...previous, id]
  );
};

const completedCount = completedMilestones.length;

const progressPercentage = milestones.length
  ? Math.round((completedCount / milestones.length) * 100)
  : 0;


const startEditingMilestone = (milestone) => {
  setMilestoneEdits({
    title: milestone.title,
    description: milestone.description,
    duration: milestone.duration
  });

  setEditingMilestoneId(milestone.id);
};

const handleMilestoneEdit = (field, value) => {
  setMilestoneEdits((previous) => ({
    ...previous,
    [field]: value
  }));
};

const saveMilestoneEdit = (id) => {
  if (
    !milestoneEdits.title.trim() ||
    !milestoneEdits.description.trim() ||
    Number(milestoneEdits.duration) <= 0
  ) {
    onNotice("Please enter valid milestone details.");
    return;
  }

  const updatedMilestones = milestones.map((milestone) =>
    milestone.id === id
      ? {
          ...milestone,
          ...milestoneEdits,
          duration: Number(milestoneEdits.duration)
        }
      : milestone
  );

  onUpdateMilestones(updatedMilestones);

  localStorage.setItem(
    `briefready_milestones_${result.originalRequest}`,
    JSON.stringify(updatedMilestones)
  );

  setEditingMilestoneId(null);
  setMilestoneEdits({});

  onNotice("Milestone updated and saved successfully.");
};

const cancelMilestoneEdit = () => {
  setEditingMilestoneId(null);
  setMilestoneEdits({});
};


  const toggleDeliverable = (index) => {
    setCheckedItems((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const completed = checkedItems.length;
  const progress = result.deliverables.length
    ? Math.round((completed / result.deliverables.length) * 100)
    : 0;

const projectRisks = result.projectRisks || [];
const acceptanceCriteria = result.acceptanceCriteria || [];

  return (
    <section className="analysis-section">

      <div className="analysis-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" />
            PROJECT INTELLIGENCE
          </div>

          <h2>Your clarity <span>report.</span></h2>

          <p>
            A structured view of what your client said
            and what still needs clarification.
          </p>
        </div>

        <div className="report-actions">
          <button className="outline-button" onClick={onCopy}>
            <Copy size={15} />
            Copy
          </button>

          <button className="outline-button" onClick={onExport}>
            <Download size={15} />
            Export TXT
          </button>

          <button className="save-button" onClick={onSave}>
            <Plus size={16} />
            Save brief
          </button>
        </div>
      </div>

      <div className="metrics-grid">

        <div className="metric-card score-card">
          <div className="metric-top">
            <span>CLARITY SCORE</span>
            <Target size={18} />
          </div>

          <div className="score-content">
            <div className="score-number">
              {result.score}<span>%</span>
            </div>

            <div className="score-description">
              <strong>
                {result.score >= 75
                  ? "Good clarity"
                  : result.score >= 45
                    ? "Needs attention"
                    : "More clarity needed"}
              </strong>
              <span>Based on identified project details.</span>
            </div>
          </div>

          <div className="score-track">
            <div style={{ width: `${result.score}%` }} />
          </div>
        </div>

        <MetricCard
          number={result.confirmed.length}
          label="Confirmed"
          subtitle="Clearly requested"
          icon={CheckCircle2}
          type="confirmed"
        />

        <MetricCard
          number={result.unclear.length}
          label="Unclear"
          subtitle="Needs clarification"
          icon={AlertCircle}
          type="unclear"
        />

        <MetricCard
          number={result.missing.length}
          label="Missing"
          subtitle="Not yet provided"
          icon={CircleHelp}
          type="missing"
        />
      </div>

      <div className="analysis-grid">

        <div className="analysis-main-column">

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Clarity ledger</h3>
                <p>Understand every requirement before development.</p>
              </div>

              <span className="panel-tag">ANALYSIS</span>
            </div>

            <div className="ledger-group">
              <div className="ledger-heading confirmed-heading">
                <CheckCircle2 size={17} />
                <strong>Confirmed requirements</strong>
                <span>{result.confirmed.length}</span>
              </div>

              {result.confirmed.length === 0 ? (
                <p className="no-items">No confirmed requirements detected.</p>
              ) : (
                result.confirmed.map((item, index) => (
                  <div className="ledger-item" key={index}>
                    <div className="ledger-item-dot confirmed-dot" />

                    <div className="ledger-item-content">
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>

                      <div className="evidence">
                        <span>EVIDENCE</span>
                        <q>{item.evidence}</q>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="ledger-group">
              <div className="ledger-heading unclear-heading">
                <AlertCircle size={17} />
                <strong>Unclear requirements</strong>
                <span>{result.unclear.length}</span>
              </div>

              {result.unclear.length === 0 ? (
                <p className="no-items">No unclear requirements detected.</p>
              ) : (
                result.unclear.map((item, index) => (
                  <div className="ledger-item" key={index}>
                    <div className="ledger-item-dot unclear-dot" />

                    <div className="ledger-item-content">
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>

                      {item.evidence && (
                        <div className="evidence">
                          <span>SOURCE</span>
                          <q>{item.evidence}</q>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="ledger-group">
              <div className="ledger-heading missing-heading">
                <CircleHelp size={17} />
                <strong>Missing information</strong>
                <span>{result.missing.length}</span>
              </div>

              {result.missing.map((item, index) => (
                <div className="ledger-item" key={index}>
                  <div className="ledger-item-dot missing-dot" />

                  <div className="ledger-item-content">
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel questions-panel">
              
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Project risk assessment</h3>
                <p>Potential issues that may affect project delivery.</p>
              </div>

              <ShieldCheck size={19} />
            </div>

            {projectRisks.length === 0 ? (
              <p className="no-items">
                No major project risks detected.
              </p>
            ) : (
              projectRisks.map((risk, index) => (
                <div className="ledger-item" key={index}>
                  <div className="ledger-item-content">
                    <div className="metric-top">
                      <strong>{risk.title}</strong>

                      <span className={`risk-badge ${risk.severity?.toLowerCase() || "medium"}`}>
                        {risk.severity || "Review"}
                      </span>
                    </div>

                    <p>{risk.description}</p>

                    {risk.evidence && (
                      <div className="evidence">
                        <span>RISK SOURCE</span>
                        <q>{risk.evidence}</q>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

            <div className="panel-heading">
              <div>
                <h3>Questions to ask your client</h3>
                <p>Resolve uncertainties before agreeing to the scope.</p>
              </div>

              <MessageSquareText size={19} />
            </div>

            {customQuestions.map((question, index) => (
              <div className="question-item" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>

                <p>{question}</p>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(question);
                    onNotice("Question copied.");
                  }}
                  title="Copy question"
                >
                  <Copy size={15} />
                </button>
              </div>
            ))}

            <button
              className="copy-questions"
              onClick={() => onCopy()}
            >
              Copy complete brief
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="analysis-side-column">

          <div className="panel deliverables-panel">
            <div className="panel-heading">
              <div>
                <h3>Deliverables checklist</h3>
                <p>Track what needs to be delivered.</p>
              </div>

              <ClipboardList size={19} />
            </div>

            <div className="deliverable-progress">
              <div>
                <strong>{completed} of {result.deliverables.length}</strong>
                <span>completed</span>
              </div>

              <strong>{progress}%</strong>
            </div>

            <div className="deliverable-track">
              <div style={{ width: `${progress}%` }} />
            </div>

            <div className="deliverables-list">
              {result.deliverables.map((item, index) => (
                <label className="deliverable-item" key={index}>
                  <input
                    type="checkbox"
                    checked={checkedItems.includes(index)}
                    onChange={() => toggleDeliverable(index)}
                  />

                  <span className="custom-checkbox">
                    <CheckCircle2 size={15} />
                  </span>

                  <span className={checkedItems.includes(index) ? "completed-text" : ""}>
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>


          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Acceptance criteria</h3>
                <p>Define when the project can be considered complete.</p>
              </div>

              <FileCheck2 size={19} />
            </div>

            {acceptanceCriteria.length === 0 ? (
              <p className="no-items">
                No acceptance criteria generated yet.
              </p>
            ) : (
              acceptanceCriteria.map((item, index) => (
                <div className="ledger-item" key={index}>
                  <div className="ledger-item-dot confirmed-dot" />

                  <div className="ledger-item-content">
                    <strong>{item.title}</strong>
                    <p>{item.criteria}</p>
                  </div>
                </div>
              ))
            )}
          </div>

              

          <div className="original-request-panel">
            <div className="original-heading">
              <FileText size={17} />
              <strong>Original request</strong>
            </div>

            <p>“{result.originalRequest}”</p>

            <div className="original-footer">
              <span>CLIENT SOURCE</span>
              <ShieldCheck size={15} />
            </div>
          </div>

          <div className="scope-card">
            <div className="scope-icon">
              <Clock3 size={19} />
            </div>

            <h3>Before you commit.</h3>

            <p>
              Unanswered questions can become scope disagreements.
              Confirm the details before development begins.
            </p>

            <span>CLARITY FIRST. ALWAYS.</span>
          </div>
                </div>
      </div>

      <section className="milestone-section">
        <div className="section-heading">
          <div>
            <h2>Project Timeline</h2>
            <p>Your suggested project roadmap</p>
          </div>
          <span className="section-tag">Suggested Roadmap</span>
        </div>

        <div className="timeline-progress">
  <div className="timeline-progress-info">
    <span>Overall Project Progress</span>
    <strong>{progressPercentage}%</strong>
  </div>

  <div className="timeline-progress-track">
    <div
      className="timeline-progress-fill"
      style={{ width: `${progressPercentage}%` }}
    />
  </div>

  <p>
    {completedCount} of {milestones.length} milestones completed
  </p>
</div>

        <div className="milestone-list">
  {milestones.map((milestone) => (
    <div className="milestone-card" key={milestone.id}>
      <div className="milestone-number">
        {String(milestone.id).padStart(2, "0")}
      </div>

      <div className="milestone-content">
        {editingMilestoneId === milestone.id ? (
          <div className="milestone-edit-form">
            <label>Milestone Title</label>
            <input
              type="text"
              value={milestoneEdits.title}
              onChange={(e) =>
                handleMilestoneEdit("title", e.target.value)
              }
            />

            <label>Description</label>
            <textarea
              value={milestoneEdits.description}
              onChange={(e) =>
                handleMilestoneEdit("description", e.target.value)
              }
            />

            <label>Duration (Days)</label>
            <input
              type="number"
              min="1"
              value={milestoneEdits.duration}
              onChange={(e) =>
                handleMilestoneEdit("duration", e.target.value)
              }
            />

            <div className="milestone-edit-actions">
              <button onClick={() => saveMilestoneEdit(milestone.id)}>
                Save Changes
              </button>

              <button onClick={cancelMilestoneEdit}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="milestone-title-row">
              <h3>{milestone.title}</h3>
              <span>{milestone.duration} days</span>
            </div>

            <p>{milestone.description}</p>

            <ul>
              {milestone.tasks.map((task, index) => (
                <li key={index}>{task}</li>
              ))}
            </ul>

            <div className="milestone-edit-actions">
              <button
                onClick={() => startEditingMilestone(milestone)}
              >
                Edit Milestone
              </button>

              <button
                className={`milestone-status ${
                  completedMilestones.includes(milestone.id)
                    ? "completed"
                    : ""
                }`}
                onClick={() => toggleMilestone(milestone.id)}
              >
                {completedMilestones.includes(milestone.id)
                  ? "✓ Completed"
                  : "Mark as Complete"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  ))}
</div>
      </section>
    </section>
  );
}


function MetricCard({
  number,
  label,
  subtitle,
  icon: Icon,
  type
}) { 
return(
    <div className={`metric-card metric-${type}`}>
      <div className="metric-top">
        <span>{label.toUpperCase()}</span>
        <Icon size={18} />
      </div>

      <div className="metric-number">
        {number}
      </div>

      <div className="metric-subtitle">
        {subtitle}
      </div>
    </div>
  );
}
