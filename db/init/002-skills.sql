SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS skills (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('backend', 'frontend', 'database', 'tools') NOT NULL,
    icon_url VARCHAR(512) NOT NULL,
    sort_order INT UNSIGNED NOT NULL
) DEFAULT CHARACTER SET utf8mb4;

INSERT INTO skills (id, name, category, icon_url, sort_order) VALUES
    ('golang', 'Go', 'backend', '/skills/golang-icon.svg', 10),
    ('python', 'Python', 'backend', '/skills/python-icon.svg', 20),
    ('ts', 'TypeScript', 'frontend', '/skills/ts-icon.svg', 10),
    ('react', 'React', 'frontend', '/skills/react-icon.svg', 20),
    ('vue', 'Vue', 'frontend', '/skills/vue-icon.svg', 30),
    ('postgres', 'PostgreSQL', 'database', '/skills/postgres-icon.svg', 10),
    ('redis', 'Redis', 'database', '/skills/redis-icon.svg', 20),
    ('docker', 'Docker', 'tools', '/skills/docker-icon.svg', 10),
    ('git', 'Git', 'tools', '/skills/git-icon.svg', 20),
    ('figma', 'Figma', 'tools', '/skills/figma-icon.svg', 30)
ON DUPLICATE KEY UPDATE id = skills.id;
