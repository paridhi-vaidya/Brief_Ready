# BriefReady — Technical Documentation

## 1. Project Overview

BriefReady is a web-based project-scoping platform designed to convert vague client requests into structured and actionable project briefs.

It helps freelancers, software developers and small teams understand project expectations before starting development.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Requirement analysis and milestone generation |
| CSS | User interface styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MySQL | Persistent database storage |
| mysql2 | MySQL database connectivity |
| dotenv | Environment variable management |
| Browser Local Storage | Retaining edited milestone information |

## 3. Requirement Analysis Logic

BriefReady currently uses a JavaScript-based rule-driven analysis approach.

The `analyzeRequest()` function processes the client's original project request using keyword matching and predefined conditions.

### Analysis stages

**A. Confirmed Requirements**

Identifies requirements explicitly mentioned by the client, such as:
- Website requirement
- Premium visual direction
- Mobile-friendly experience
- Product display
- Contact functionality
- Admin area

**B. Unclear Requirements**

Identifies details that require further clarification, such as:
- Project deadline
- Design expectations
- Admin permissions
- Pending project details
- Unspecified feature scope

**C. Missing Information**

Identifies information not provided in the request, including:
- Required website pages
- Product information
- Content and branding
- Budget
- Final deadline
- Acceptance criteria
- Admin functionality

**D. Evidence Extraction**

The `findEvidence()` function searches the original request for matching phrases. These phrases are included with identified requirements to make the analysis more transparent.

**E. Clarity Score**

The system calculates a clarity score using the following formula:

```text
Total = Confirmed + Unclear + Missing

Clarity Score =
((Confirmed + 0.4 × Unclear) / Total) × 100
```

The score is rounded to the nearest whole number.

**F. Project Risks**

The system identifies potential risks such as:
- Unrealistic deadline risk
- Scope creep risk
- Unclear administrative scope
- Budget uncertainty

**G. Acceptance Criteria and Client Questions**

Predefined acceptance criteria and clarification questions help the user establish expectations with the client before development begins.

## 4. Milestone Planning

The `generateMilestones()` function generates five suggested project stages:

1. Requirement Gathering
2. Planning and Design
3. Development
4. Testing and Review
5. Final Delivery

Each milestone includes a title, description, estimated duration, tasks and status.

Users can edit milestone information and track completion progress.

Edited milestone information is stored in browser Local Storage.

These durations are initial planning suggestions, not confirmed client deadlines.

## 5. Backend API Documentation

The backend uses Express.js to provide REST API endpoints for project brief management.

Base URL (local development):

`http://localhost:5000/api`

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend availability |
| POST | `/briefs` | Saves a project brief |
| GET | `/briefs` | Retrieves saved briefs |
| DELETE | `/briefs/:id` | Deletes a saved brief |

### POST /api/briefs

Accepts project brief information, including:
- Title
- Original request
- Confirmed requirements
- Unclear requirements
- Missing information
- Client questions
- Deliverables
- Clarity score
- Project risks
- Acceptance criteria

The backend validates that the original project request is provided before saving the brief.

### GET /api/briefs

Retrieves saved project briefs from the MySQL database, ordered by creation date.

### DELETE /api/briefs/:id

Deletes a saved brief using its database ID.

The API returns a not-found response if the requested brief does not exist.

## 6. Database Design

BriefReady uses MySQL with a `briefs` table.

The table stores:

- `id` — Unique brief identifier.
- `title` — Project brief title.
- `original_request` — Original client request.
- `confirmed` — Confirmed requirements in JSON format.
- `unclear` — Unclear requirements in JSON format.
- `missing` — Missing information in JSON format.
- `questions` — Client clarification questions.
- `deliverables` — Project deliverables.
- `clarity_score` — Calculated clarity score.
- `project_risks` — Identified project risks.
- `acceptance_criteria` — Project approval criteria.
- `created_at` — Brief creation timestamp.

The database structure is provided in `database.sql`.

## 7. AI Models, Datasets and External Services

**AI Models:** No external AI model or machine-learning model is currently integrated. Requirement analysis is performed using predefined JavaScript rules and keyword matching.

**Datasets:** No external training or testing dataset is used. The current analysis relies on predefined rules and sample project requests.

**External APIs:** No third-party AI or external data API is currently required for the core analysis workflow.

**External Services:** No external service is required for local execution of the core application.

## 8. Security and Configuration

- Database credentials are maintained in environment variables.
- The `.env` file is excluded from GitHub using `.gitignore`.
- Database queries use parameterized execution through `mysql2`.
- Backend configuration is managed using `dotenv`.

## 9. Current Limitations

- Requirement analysis uses predefined keyword rules rather than contextual AI understanding.
- Some requirements may need manual verification.
- Suggested milestones are generated from predefined project stages.
- Milestone edits are stored in browser Local Storage rather than the MySQL database.
- Advanced authentication and role-based access control are not part of the currently documented core workflow.

## 10. Future Enhancements

Potential improvements include:

- AI-powered natural-language requirement analysis.
- Automatic project effort and budget estimation.
- Client approval and sign-off workflows.
- Brief version history.
- Advanced project scheduling.
- More flexible and customizable milestone generation.

## 11. Conclusion

BriefReady provides a structured approach to project scoping by helping users identify requirements, clarify uncertainties, understand risks and plan project milestones.

Its modular architecture provides a foundation for future enhancements while keeping the current workflow transparent and practical.