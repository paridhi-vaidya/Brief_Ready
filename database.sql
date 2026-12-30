
CREATE DATABASE IF NOT EXISTS briefready;

USE briefready;

CREATE TABLE IF NOT EXISTS briefs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL DEFAULT 'Untitled Brief',
    original_request TEXT NOT NULL,
    confirmed JSON,
    unclear JSON,
    missing JSON,
    questions JSON,
    deliverables JSON,
    clarity_score INT DEFAULT 0,
    project_risks JSON,
    acceptance_criteria JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
