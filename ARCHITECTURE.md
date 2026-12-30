# BriefReady — Product Architecture

## 1. Overview

BriefReady is a project-scoping platform that transforms vague client requests into structured, actionable project briefs.

It helps freelancers, developers and small teams identify confirmed requirements, unclear expectations, missing information and potential project risks before development begins.

## 2. System Architecture

BriefReady uses a three-layer architecture:

1. **Frontend:** React and Vite provide the user interface and handle user interactions.
2. **Backend:** Node.js and Express provide REST API endpoints for saving, retrieving and deleting project briefs.
3. **Database:** MySQL stores saved project brief information.

The requirement analysis and milestone generation logic currently run in the frontend using JavaScript.



## 3. Architecture Flow

```text
                 +----------------------+
                 |         USER         |
                 | Enters Project Request|
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 |    REACT FRONTEND    |
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 | JAVASCRIPT ANALYSIS  |
                 |   REQUIREMENT LOGIC  |
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 | REQUIREMENT CLASSIFIER|
                 +----------+-----------+
                            |
               +------------+------------+
               |            |            |
               v            v            v
         +-----------+ +----------+ +-----------+
         | CONFIRMED | | UNCLEAR  | |  MISSING  |
         |REQUIREMENTS| | DETAILS | |INFORMATION|
         +-----+-----+ +----+-----+ +-----+-----+
               |            |             |
               +------------+-------------+
                            |
                            v
                 +----------------------+
                 |  STRUCTURED BRIEF    |
                 | Questions            |
                 | Deliverables         |
                 | Risks                |
                 | Clarity Score        |
                 | Acceptance Criteria  |
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 | MILESTONE PLANNING   |
                 | Editable Timeline   |
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 |   DISPLAY RESULTS   |
                 +----------+-----------+
                            |
                            v
                 +----------------------+
                 |     USER ACTIONS     |
                 +----------+-----------+
                            |
              +-------------+-------------+
              |             |             |
              v             v             v
          EDIT MILESTONES  SAVE BRIEF   VIEW / DELETE
              |             |             |
              v             +-------------+
        BROWSER LOCAL              |
           STORAGE                 v
                           +------------------+
                           | EXPRESS REST API |
                           +--------+---------+
                                    |
                                    v
                           +------------------+
                           |  MYSQL DATABASE  |
                           +------------------+
```



## 4. Main Components

### Frontend
- React for building the interactive user interface.
- Vite for frontend development and building.
- JavaScript for requirement analysis and milestone generation.
- CSS for responsive styling.
- Local storage for retaining edited milestone information in the browser.

### Backend
- Node.js for server-side execution.
- Express.js for REST API development.
- mysql2 for MySQL database connectivity.
- dotenv for environment configuration.

### Database
MySQL stores project briefs, including:
- Brief title and original request.
- Confirmed requirements.
- Unclear requirements.
- Missing information.
- Client questions.
- Deliverables.
- Clarity score.
- Project risks.
- Acceptance criteria.
- Creation timestamp.

## 5. Requirement Analysis Workflow

1. The user enters or selects a project request.
2. The JavaScript analysis function processes the request.
3. Keyword matching identifies relevant requirements.
4. Matching phrases are extracted as evidence from the original request.
5. Requirements are categorized as confirmed, unclear or missing.
6. The system generates clarification questions, deliverables, risks and acceptance criteria.
7. A clarity score is calculated using the categorized information.
8. The structured brief is displayed for review and editing.

## 6. Milestone Planning Workflow

The milestone generator creates five suggested stages:

1. Requirement Gathering
2. Planning and Design
3. Development
4. Testing and Review
5. Final Delivery

Users can edit milestone details and track completion progress. Edited milestone information is retained in browser local storage.

## 7. Technical Decisions

- React was selected to build a modular and interactive frontend.
- Express was selected to provide lightweight REST API endpoints.
- MySQL was selected for structured and persistent brief storage.
- JavaScript rule-based analysis was implemented to provide transparent requirement classification and evidence extraction.
- Local storage was used to retain milestone edits without requiring an additional database table.

## 8. Current Scope

The current implementation focuses on requirement clarification, project planning and brief management.

It does not currently depend on an external AI model, machine-learning dataset or third-party AI API.

Future improvements may include AI-powered natural-language analysis, project estimation, client approval workflows and project version history.