# BriefReady

## 🚀 Live Demo

**Try BriefReady here:** https://brief-ready-frontend-4dq2.onrender.com

BriefReady transforms vague project requests into structured, actionable project briefs.

### Clarity Before Commitment

BriefReady is a project scoping and requirement analysis platform that converts unstructured client requests into well-defined, actionable project briefs.

The platform helps freelancers, software developers, and small development teams establish a clearer understanding of project expectations before implementation. It identifies confirmed requirements, highlights ambiguities, identifies missing information, and organizes project deliverables into a structured plan.

## Overview

Unclear project requirements can lead to misunderstandings, scope changes, missed expectations, and inefficient development workflows.

BriefReady addresses this challenge by providing a structured approach to requirement clarification and project planning. It helps users distinguish between established requirements and unresolved decisions, making it easier to communicate with clients and plan development activities.

## Core Capabilities

**Requirement Classification**

Organizes project information into confirmed requirements, unclear statements, and missing details, helping users identify what is established and what requires further clarification.

**Requirement Clarity Assessment**

Provides a clarity score to indicate how well-defined the submitted project request is.

**Client Clarification Questions**

Generates relevant questions to help resolve uncertainties and obtain essential information before development begins.

**Deliverables Management**

Converts identified project expectations into an organized deliverables checklist.

**Project Risk Analysis**

Highlights potential project risks associated with incomplete requirements and unresolved decisions.

**Acceptance Criteria**

Establishes measurable conditions that can be used to evaluate whether the expected project outcomes have been achieved.

**Timeline and Milestone Planning**

Organizes project activities into suggested milestones with editable titles, descriptions, and durations.

**Progress Tracking**

Enables users to monitor milestone completion and review overall project progress.

**Brief Management**

Supports saving project briefs, maintaining milestone edits, and accessing previously created project information.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MySQL |
| API | RESTful APIs |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/paridhi-vaidya/Brief_Ready.git
cd Brief_Ready
```

### 2. Configure the Backend

Navigate to the backend directory and install the dependencies.

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables using your local MySQL credentials.

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=briefready
JWT_SECRET=your_secret_key
```

Create the required MySQL database and tables according to the application's database schema.

Start the backend server:

```bash
npm run dev
```

### 3. Configure the Frontend

Open a separate terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
npm run dev
```

Once the development server starts, open the local URL provided by Vite in your browser.

## Project Objective

BriefReady aims to improve the initial stages of software project development by making requirement clarification and project planning more systematic.

The platform focuses on reducing ambiguity, improving communication between clients and developers, and providing a structured foundation for project execution.

## Repository

Source code: https://github.com/paridhi-vaidya/Brief_Ready

---

**BriefReady — Clarity Before Commitment.**
