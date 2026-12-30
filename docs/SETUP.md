# Local setup

## Requirements
- Docker Desktop with Docker Compose v2
- 4 GB of available memory recommended

## Start
1. Clone the repository.
2. Copy `.env.example` to `.env`.
3. Run `docker compose up --build`.
4. Open the workspace at http://localhost:3000.
5. API health endpoint: http://localhost:4000/api/health.

The services bind to 127.0.0.1. Keep them local. The database is available on 127.0.0.1:5433 for inspection.

## Demo identities
- Alice: alice@northwind.test
- Bob: bob@northwind.test
- Carol: carol@contoso.test
- Password for all seeded accounts: password

These credentials are disposable lab fixtures. Never reuse them outside this environment.

## Reset
Run `docker compose down -v` to remove the database volume and restore the seed data on the next start.
