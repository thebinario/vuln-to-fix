CREATE TABLE IF NOT EXISTS tenants (id SERIAL PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, tenant_id INTEGER NOT NULL REFERENCES tenants(id), email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'member');
CREATE TABLE IF NOT EXISTS projects (id SERIAL PRIMARY KEY, tenant_id INTEGER NOT NULL REFERENCES tenants(id), name TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS documents (id SERIAL PRIMARY KEY, tenant_id INTEGER NOT NULL REFERENCES tenants(id), project_id INTEGER REFERENCES projects(id), owner_id INTEGER NOT NULL REFERENCES users(id), title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '');
INSERT INTO tenants (id,name) VALUES (1,'Northwind Studio'),(2,'Contoso Labs') ON CONFLICT DO NOTHING;
-- Local-only demo password for all seeded users: password
INSERT INTO users (id,tenant_id,email,password_hash,role) VALUES
(1,1,'alice@northwind.test','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGvhlW3uK5xw3m8G6e','member'),
(2,1,'bob@northwind.test','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGvhlW3uK5xw3m8G6e','member'),
(3,2,'carol@contoso.test','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGvhlW3uK5xw3m8G6e','admin') ON CONFLICT DO NOTHING;
INSERT INTO projects (id,tenant_id,name) VALUES (1,1,'Website Renewal'),(2,2,'Internal Tools') ON CONFLICT DO NOTHING;
INSERT INTO documents (id,tenant_id,project_id,owner_id,title,body) VALUES
(101,1,1,1,'Alice - Launch Plan','Confidential launch notes owned by Alice.'),
(102,1,1,2,'Bob - Budget Draft','Confidential budget draft owned by Bob.'),
(201,2,2,3,'Contoso - Security Review','Private security review owned by Carol.') ON CONFLICT DO NOTHING;
SELECT setval('tenants_id_seq',(SELECT MAX(id) FROM tenants));
SELECT setval('users_id_seq',(SELECT MAX(id) FROM users));
SELECT setval('projects_id_seq',(SELECT MAX(id) FROM projects));
SELECT setval('documents_id_seq',(SELECT MAX(id) FROM documents));
