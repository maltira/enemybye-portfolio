REVOKE IF EXISTS ALL PRIVILEGES ON `portfolio`.* FROM 'portfolio_reader'@'%';
GRANT SELECT ON `portfolio`.`projects` TO 'portfolio_reader'@'%';
GRANT SELECT ON `portfolio`.`project_photos` TO 'portfolio_reader'@'%';
GRANT SELECT ON `portfolio`.`skills` TO 'portfolio_reader'@'%';
