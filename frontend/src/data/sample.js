
export const sampleRequest = `Build a modern website for my small coffee business quickly. It should look premium and work well on phones. Customers should be able to see our products and contact us. I also want an admin side so I can update things. We can discuss the exact details later.`;

// Find the actual phrase used in the client's request.
function findEvidence(text, phrases) {
  for (const phrase of phrases) {
    const index = text.toLowerCase().indexOf(phrase.toLowerCase());

    if (index !== -1) {
      return text.substring(index, index + phrase.length);
    }
  }

  return null;
}

export function analyzeRequest(rawRequest) {
  const text = rawRequest.trim();
  const lower = text.toLowerCase();

  const confirmed = [];
  const unclear = [];
  const missing = [];
  const projectRisks = [];

  const addConfirmed = (title, description, phrases) => {
    const evidence = findEvidence(text, phrases);

    if (evidence) {
      confirmed.push({ title, description, evidence });
    }
  };

  const addUnclear = (title, description, phrases) => {
    const evidence = findEvidence(text, phrases);

    if (evidence) {
      unclear.push({ title, description, evidence });
    }
  };

  const addMissing = (title, description) => {
    missing.push({ title, description });
  };

  // CONFIRMED REQUIREMENTS

  if (lower.includes("website")) {
    addConfirmed(
      "Website required",
      "The client has requested a website.",
      ["website"]
    );
  }

  if (lower.includes("premium")) {
    addConfirmed(
      "Premium visual direction",
      "The client wants a premium-looking design.",
      ["premium"]
    );
  }

  if (
    lower.includes("phone") ||
    lower.includes("mobile") ||
    lower.includes("responsive")
  ) {
    addConfirmed(
      "Mobile-friendly experience",
      "The website must support mobile devices.",
      ["work well on phones", "mobile", "responsive", "phone"]
    );
  }

  if (lower.includes("products")) {
    addConfirmed(
      "Product display",
      "Customers should be able to view products.",
      ["see our products", "view products", "display products", "products"]
    );
  }

  if (lower.includes("contact")) {
    addConfirmed(
      "Contact functionality",
      "Customers need a way to contact the business.",
      ["contact us", "contact"]
    );
  }

  if (lower.includes("admin")) {
    addConfirmed(
      "Admin area",
      "An administrative area is required.",
      ["admin side", "admin dashboard", "admin panel", "admin"]
    );

    addUnclear(
      "Admin permissions",
      "The exact admin capabilities and access permissions are not defined.",
      ["admin side", "admin dashboard", "admin panel", "admin"]
    );
  }

  // UNCLEAR REQUIREMENTS

  if (
    lower.includes("quickly") ||
    lower.includes("soon") ||
    lower.includes("asap")
  ) {
    addUnclear(
      "Project deadline",
      "The client has not provided a specific delivery date.",
      ["as soon as possible", "quickly", "soon", "asap"]
    );
  }

  if (
    lower.includes("premium") ||
    lower.includes("attractive") ||
    lower.includes("modern") ||
    lower.includes("professional")
  ) {
    addUnclear(
      "Design expectations",
      "The visual direction is subjective and needs examples or brand guidelines.",
      ["premium", "attractive", "modern", "professional"]
    );
  }

  if (
    lower.includes("later") ||
    lower.includes("discuss") ||
    lower.includes("details") ||
    lower.includes("decide")
  ) {
    addUnclear(
      "Pending project details",
      "Some requirements still need clarification from the client.",
      [
        "discuss the exact details later",
        "discuss later",
        "decide later",
        "details later"
      ]
    );
  }

  if (
    lower.includes("everything") ||
    lower.includes("all features") ||
    lower.includes("all important")
  ) {
    addUnclear(
      "Unspecified feature scope",
      "The client has not identified exactly which features are required.",
      ["everything", "all features", "all important pages"]
    );
  }

  // MISSING INFORMATION

  if (
    !lower.includes("page") &&
    !lower.includes("homepage") &&
    !lower.includes("home page")
  ) {
    addMissing(
      "Website pages",
      "The required pages and website structure have not been specified."
    );
  }

  if (!lower.includes("price") && !lower.includes("pricing")) {
    addMissing(
      "Product information",
      "Product names, descriptions, prices and images are not fully specified."
    );
  }

  if (
    !lower.includes("logo") &&
    !lower.includes("branding") &&
    !lower.includes("brand")
  ) {
    addMissing(
      "Content and branding",
      "Logo, brand guidelines, website text and images are not specified."
    );
  }

  if (!lower.includes("budget") && !lower.includes("cost")) {
    addMissing(
      "Budget",
      "The project budget has not been provided."
    );
  }

  if (
    !lower.includes("deadline") &&
    !lower.includes("within") &&
    !lower.includes("by ")
  ) {
    addMissing(
      "Final deadline",
      "A specific delivery date has not been confirmed."
    );
  }

  if (
    !lower.includes("acceptance criteria") &&
    !lower.includes("approval conditions")
  ) {
    addMissing(
      "Acceptance criteria",
      "There is no defined checklist for approving the completed project."
    );
  }

  if (
    lower.includes("admin") &&
    !lower.includes("manage products") &&
    !lower.includes("manage orders") &&
    !lower.includes("manage users")
  ) {
    addMissing(
      "Admin functionality",
      "The exact information the admin should manage is not defined."
    );
  }

  // PROJECT RISKS

  if (
    lower.includes("quickly") ||
    lower.includes("soon") ||
    lower.includes("asap")
  ) {
    projectRisks.push({
      title: "Unrealistic deadline risk",
      description:
        "A delivery expectation exists without a confirmed date or development schedule.",
      severity: "Medium",
      evidence: findEvidence(text, ["quickly", "soon", "asap"])
    });
  }

  if (
    lower.includes("later") ||
    lower.includes("discuss") ||
    lower.includes("details")
  ) {
    projectRisks.push({
      title: "Scope creep risk",
      description:
        "Unresolved requirements may lead to additional work and disagreements.",
      severity: "High",
      evidence: findEvidence(text, [
        "discuss the exact details later",
        "discuss later",
        "details later"
      ])
    });
  }

  if (
    lower.includes("admin") &&
    !lower.includes("manage products") &&
    !lower.includes("manage orders")
  ) {
    projectRisks.push({
      title: "Unclear administrative scope",
      description:
        "Without defined admin permissions and responsibilities, implementation may need rework.",
      severity: "Medium",
      evidence: findEvidence(text, ["admin side", "admin dashboard", "admin"])
    });
  }

  if (!lower.includes("budget") && !lower.includes("cost")) {
    projectRisks.push({
      title: "Budget uncertainty",
      description:
        "Without a budget, resource allocation and cost expectations cannot be confirmed.",
      severity: "Medium",
      evidence: null
    });
  }

  // ACCEPTANCE CRITERIA

  const acceptanceCriteria = [
    {
      title: "Website functionality",
      criteria: "All agreed website pages and features must work correctly."
    },
    {
      title: "Mobile responsiveness",
      criteria: "The website must display and function correctly on mobile devices."
    },
    {
      title: "Product display",
      criteria: "Customers must be able to view the agreed product information."
    },
    {
      title: "Contact functionality",
      criteria: "Customers must have a working method to contact the business."
    },
    {
      title: "Admin functionality",
      criteria: "The agreed admin operations must work with appropriate access permissions."
    },
    {
      title: "Client approval",
      criteria: "The completed website must be reviewed against the approved requirements."
    }
  ];

  // SMART CLIENT QUESTIONS

  const questions = [
    "How many pages should the website contain?",
    "Which products and product details should be displayed?",
    "Do you have a logo, brand colours and website content?",
    "What specific features should the admin dashboard include?",
    "What is the expected project budget?",
    "What is the exact delivery deadline?",
    "What conditions must be met for you to approve the final website?"
  ];

  // DELIVERABLES

  const deliverables = [
    "Responsive business website",
    "Product listing section",
    "Customer contact section",
    "Admin dashboard",
    "Mobile and desktop testing",
    "Final review and client approval"
  ];

  // CLARITY SCORE

  const total = confirmed.length + unclear.length + missing.length;

  const score = total
    ? Math.round(
        ((confirmed.length + unclear.length * 0.4) / total) * 100
      )
    : 0;

  return {
    originalRequest: rawRequest,
    confirmed,
    unclear,
    missing,
    questions,
    deliverables,
    score,
    projectRisks,
    acceptanceCriteria
  };
}

// milestones
export function generateMilestones(deliverables = []) {
  const stages = [
    {
      title: "Requirement Gathering",
      description: "Confirm project scope, features and client expectations.",
      duration: 2
    },
    {
      title: "Planning & Design",
      description: "Prepare project structure, wireframes and visual design.",
      duration: 3
    },
    {
      title: "Development",
      description: "Build the core features and integrate functionality.",
      duration: 7
    },
    {
      title: "Testing & Review",
      description: "Test functionality, fix issues and review deliverables.",
      duration: 3
    },
    {
      title: "Final Delivery",
      description: "Complete final checks and hand over the project.",
      duration: 1
    }
  ];

  return stages.map((stage, index) => ({
    id: index + 1,
    title: stage.title,
    description: stage.description,
    duration: stage.duration,
    tasks: index === 2 && deliverables.length
      ? deliverables
      : [stage.description],
    status: index === 0 ? "In Progress" : "Upcoming"
  }));
}
