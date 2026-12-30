# BriefReady --- Technical Documentation

## 1. Product overview

BriefReady is a web-based project-brief preparation tool. It helps
freelancers, developers and small teams turn an unclear client request
into a structured brief before work begins.

The user enters one project request. The application organizes the text
into: - Original request - Confirmed requirements - Unclear
requirements - Missing client decisions - Clarifying questions -
Suggested deliverables - Project risks - Acceptance criteria - Suggested
milestones / progress information - A clarity score

The result is editable. Users can copy the brief and save or delete
saved briefs.

## 2. Architecture

``` text
User / Browser
     |
     v
React + Vite frontend (deployed on Render)
     |
     | HTTPS requests (JSON)
     v
Node.js + Express REST API (deployed on Vercel)
     |
     | mysql2 connection over TLS
     v
TiDB Cloud database (MySQL-compatible)
```

### Main components

-   **Presentation layer:** React interface, styled with CSS; Vite
    provides the development server and production build.
-   **Analysis layer:** JavaScript requirement-parsing and
    classification logic in the frontend. It organizes request text
    using application rules and heuristics.
-   **API layer:** Express routes expose health and saved-brief
    operations.
-   **Persistence layer:** TiDB Cloud stores saved briefs using its
    MySQL-compatible interface.

## 3. Main technical decisions

1.  **React + Vite:** chosen to build a component-based interactive
    interface and produce a static production build.
2.  **Node.js + Express:** chosen for a lightweight JavaScript REST API.
3.  **TiDB Cloud:** selected for hosted relational persistence with
    MySQL compatibility.
4.  **mysql2:** used by the backend to communicate with the database.
5.  **Separate deployments:** the frontend is hosted on Render and the
    API on Vercel; the frontend uses `VITE_API_URL` to identify the
    deployed API.
6.  **Rule-based analysis:** the MVP does not call an external
    generative-AI service. It uses JavaScript rules/heuristics to
    classify information. This keeps the prototype simple, explainable
    and demonstrable, but it can misclassify complex or ambiguous
    natural-language requests.

## 4. Technologies, libraries and external services

  Technology / service                      Purpose
  ----------------------------------------- ----------------------------------------------
  React                                     Frontend UI
  Vite                                      Frontend development and build tooling
  JavaScript                                UI behavior and rule-based request analysis
  CSS                                       Styling and responsive presentation
  Node.js                                   Backend runtime
  Express                                   REST API
  mysql2                                    MySQL-compatible database driver
  TiDB Cloud Starter                        Hosted database
  Render                                    Frontend deployment and hosting
  Vercel                                    Backend/API deployment and hosting
  Git and GitHub                            Version control and public source repository
  lucide-react (where imported in the UI)   Interface icons
  dotenv                                    Local environment-variable loading
  cors                                      Cross-origin API access
  VS Code                                   Development environment
  Chrome / Microsoft Edge                   Browser testing

### APIs and endpoints

The deployed API base URL is configured in the frontend through
`VITE_API_URL`.

  -----------------------------------------------------------------------
  Method                  Endpoint                Purpose
  ----------------------- ----------------------- -----------------------
  GET                     `/api/health`           Checks API availability
                                                  and database
                                                  connectivity

  GET                     `/api/briefs`           Retrieves saved briefs

  POST                    `/api/briefs`           Saves a brief

  DELETE                  `/api/briefs/:id`       Deletes a saved brief
                                                  by its identifier
  -----------------------------------------------------------------------

The health endpoint returns a success response when the backend can
execute a database connectivity query. The exact request/response fields
for brief operations are defined in the source code under
`backend/routes` and related controller files.

### AI models, datasets and templates

-   **External AI model:** None used in the current MVP.
-   **Training dataset:** None used.
-   **External AI API:** None used.
-   **Analysis method:** custom JavaScript rules and heuristics; output
    should be reviewed by the user and is not a substitute for client
    confirmation.
-   **UI template:** custom project interface; no external website
    template is claimed.

## 5. Data and configuration

The backend reads database connection settings from environment
variables: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and
`DB_PORT`.

The frontend reads the API base URL from `VITE_API_URL`.

Secrets are not included in the public repository. Local credentials
belong in a local `.env` file, which must remain excluded by
`.gitignore`. Production credentials are configured through the hosting
provider's environment-variable settings.

## 6. Limitations

-   Rule-based text analysis may not understand every phrasing or
    domain-specific requirement.
-   The tool cannot know a client's unstated budget, deadline or
    preferences; it highlights such information for confirmation.
-   Suggested deliverables, risks and acceptance criteria should be
    reviewed by the project owner and client.
-   The MVP does not currently integrate with external
    project-management, email or payment platforms.
-   Availability depends on the deployed frontend, API and database
    services.

## 7. Future improvements

Potential future work includes optional AI-assisted analysis with
explicit user review, stronger validation for different project types,
export to PDF/DOCX, authentication and user-specific workspaces, and
integrations with project-management tools. These are future
possibilities, not claims about the current MVP.
