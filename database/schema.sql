
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    experience_years INT NOT NULL,
    skills JSON, 
    bio TEXT
);


CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    crisis_management_score DECIMAL(5,2) CHECK (crisis_management_score BETWEEN 0 AND 100),
    sustainability_score DECIMAL(5,2) CHECK (sustainability_score BETWEEN 0 AND 100),
    team_motivation_score DECIMAL(5,2) CHECK (team_motivation_score BETWEEN 0 AND 100),
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE
);


CREATE VIEW candidate_rankings AS
SELECT 
    c.id,
    c.name,
    c.experience_years,
    e.crisis_management_score,
    e.sustainability_score,
    e.team_motivation_score,
    (e.crisis_management_score + e.sustainability_score + e.team_motivation_score) / 3 AS average_score
FROM candidates c
JOIN evaluations e ON c.id = e.candidate_id
ORDER BY average_score DESC;