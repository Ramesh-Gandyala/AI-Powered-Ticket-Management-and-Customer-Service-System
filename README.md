# AI-Powered Ticket Management and Customer Service System

A full-stack customer support platform that helps customers raise support queries, enables agents to manage and resolve tickets, and gives administrators visibility over users, agents, FAQs, and support operations. The system also includes **ULTRON**, a locally hosted AI assistant for customer support, and AI-based query categorization.

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [User Roles and Workflows](#user-roles-and-workflows)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Installation and Setup](#installation-and-setup)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Configure the Backend](#2-configure-the-backend)
  - [3. Configure Environment Variables](#3-configure-environment-variables)
  - [4. Set Up the Database](#4-set-up-the-database)
  - [5. Create an Administrator Account](#5-create-an-administrator-account)
  - [6. Start the Backend](#6-start-the-backend)
  - [7. Configure and Start the Frontend](#7-configure-and-start-the-frontend)
  - [8. Set Up ULTRON AI](#8-set-up-ultron-ai)
- [API Overview](#api-overview)
- [Authentication and Security](#authentication-and-security)
- [Troubleshooting](#troubleshooting)
- [Future Enhancements](#future-enhancements)

## Project Overview

The application follows a role-based support workflow:

1. A customer registers, verifies their email address, and signs in.
2. The customer submits a support query through the customer dashboard.
3. ULTRON's local language model classifies the query into a support category.
4. An agent reviews pending queries and converts an appropriate query into a ticket.
5. The ticket is created with the **OPEN** status and assigned to the agent who created it.
6. The agent updates the ticket status as work progresses.
7. Customers can follow their queries and ticket progress.
8. Administrators manage users, agents, tickets, and frequently asked questions.

The backend exposes REST APIs and the React frontend consumes them using the browser Fetch API.

## Key Features

### Authentication and Accounts
- Separate registration and login flows for customers and agents.
- Email verification before an account becomes active.
- Role-based access for **Admin**, **Agent**, and **Customer**.
- JWT-based authentication using access and refresh tokens.
- Google sign-in integration for supported customer accounts.

### Customer Dashboard
- Customer overview.
- Submit support queries without manually selecting a category.
- AI-assisted categorization of submitted queries.
- View submitted queries and their status.
- View tickets and ticket progress.
- Browse published FAQs.
- Access the ULTRON AI chat assistant.

### Agent Dashboard
- Agent overview and support statistics.
- Review pending customer queries.
- Convert a pending query into a ticket.
- View assigned tickets and ticket details.
- Update ticket status and maintain progress history.
- Browse published FAQs.
- Access the ULTRON AI chat assistant.

### Admin Dashboard
- Admin overview and user statistics.
- View customer and agent accounts.
- View and manage tickets.
- Create and manage FAQ categories and FAQs.
- Publish or unpublish FAQs.
- Access the ULTRON AI chat assistant.

### Ticket Management
- Category-based ticket identifiers (for example, `TMS-TECH-0001`).
- Ticket assignment to agents.
- Ticket statuses: `OPEN`, `IN_PROGRESS`, `RESOLVED`, and `CLOSED`.
- Ticket progress history with the user who made an update, previous and new status, remarks, and timestamp.
- A ticket starts as **OPEN**; an agent moves it to **IN_PROGRESS** when work actually begins.

### ULTRON AI
- AI-powered customer support chat available from the dashboards.
- Runs locally through Ollama using the `llama3.2:1b` model.
- Query categorization into `TECH`, `BILL`, `ACC`, or `GEN`.
- Local inference avoids requiring a paid hosted AI API for the configured Ollama workflows.

## User Roles and Workflows

| Role | Main responsibilities |
|---|---|
| Admin | Monitor the system, view customers and agents, manage tickets and FAQs. |
| Agent | Review pending queries, create and manage assigned tickets, update progress. |
| Customer | Register, verify email, submit queries, track tickets, read FAQs, use ULTRON. |

### Query-to-ticket lifecycle

```text
Customer submits a query
          |
          v
ULTRON classifies the query
          |
          v
Query appears in the agent's pending queries
          |
          v
Agent reviews the query and creates a ticket
          |
          v
Ticket is created with OPEN status
          |
          v
Agent begins work and updates status to IN_PROGRESS
          |
          v
Agent updates progress until RESOLVED or CLOSED
          |
          v
Customer views ticket progress
```

## Technology Stack

### Frontend
- React 19
- Vite
- React Router
- Tailwind CSS 4
- Lucide React icons
- Recharts
- Fetch API
- Google OAuth React integration

### Backend
- Python
- Django 6
- Django REST Framework
- Django REST Framework SimpleJWT
- SQLite (development database)
- Python dotenv
- Requests

### AI
- Ollama
- `llama3.2:1b`

## System Architecture

```text
┌──────────────────────────────────────────┐
│            React Frontend                │
│  Public pages | Admin | Agent | Customer  │
│         ULTRON chat interface             │
└────────────────────┬─────────────────────┘
                     │ HTTP / JSON
                     │ JWT Bearer token
                     v
┌──────────────────────────────────────────┐
│          Django REST Framework           │
│                                          │
│  Accounts       Tickets       FAQs        │
│  Notifications  AI Support    Permissions │
└──────────┬─────────────────────┬─────────┘
           │                     │
           v                     v
┌──────────────────────┐  ┌────────────────┐
│ SQLite Database      │  │ Ollama Service │
│ Users, queries,      │  │ llama3.2:1b    │
│ tickets, FAQs,       │  │ Local AI       │
│ progress, alerts     │  └────────────────┘
└──────────────────────┘
```

## Repository Structure

```text
AI-Powered-Ticket-Management-and-Customer-Service-System/
│
├── backend/
│   ├── accounts/          # Custom user model, registration, login, JWT, Google login
│   ├── tickets/           # Customer queries, tickets, assignment and progress
│   ├── FAQs/              # FAQ categories, FAQ management and publishing
│   ├── ai_support/        # ULTRON chat and AI query classification
│   ├── notifications/     # Notification APIs
│   ├── config/            # Django settings and root URL configuration
│   └── manage.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/    # Shared UI and role-based dashboard components
│   │   ├── context/       # Authentication context
│   │   ├── layouts/       # Public layouts
│   │   ├── pages/         # Public, authentication and dashboard pages
│   │   ├── routes/        # Protected routes and role checks
│   │   └── services/      # API and authentication services
│   ├── package.json
│   └── vite.config.js
│
├── requirements.txt
└── README.md
```

## Prerequisites

Install the following before starting:

- Python 3.12 or later (required by the Django 6.1 release used by this project).
- Node.js 20.19+ or 22.12+ and npm (required by the Vite version used by this project).
- Git.
- Ollama, if you want to use ULTRON chat and automatic query classification locally.
- A Google OAuth Client ID, if you want to enable Google sign-in.
- SMTP credentials, if you want registration verification emails to be delivered.

## Installation and Setup

The commands below use **Windows PowerShell**. Run them from the project root unless a different directory is specified.

### 1. Clone the Repository

```powershell
git clone https://github.com/Ramesh-Gandyala/AI-Powered-Ticket-Management-and-Customer-Service-System.git
cd AI-Powered-Ticket-Management-and-Customer-Service-System
```

### 2. Configure the Backend

Create and activate a virtual environment:

```powershell
python -m venv environment
.\environment\Scripts\Activate.ps1
```

Install the packages listed in the repository:

```powershell
pip install -r requirements.txt
```

The current settings also use Django CORS headers, and Google token verification requires the Google authentication library. Install these backend dependencies if they are not already present in your environment:

```powershell
pip install django-cors-headers google-auth
```

> **Dependency note:** The current root `requirements.txt` does not list `django-cors-headers` or `google-auth`, although the backend code uses them. They are shown as separate installation steps so a fresh setup includes them.

### 3. Configure Environment Variables

Create a file named `.env` in the **repository root** (the same directory as `requirements.txt`).

Example:

```env
# Django
DJANGO_SECRET_KEY=replace-with-a-long-random-secret-key

# Google OAuth (backend token verification)
GOOGLE_CLIENT_ID=your-google-oauth-client-id

# SMTP email configuration (example: Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-email@example.com
EMAIL_HOST_PASSWORD=your-email-app-password

# Optional: only needed if you configure/use the OpenAI service
OPENAI_API_KEY=
```

Important:
- Generate your own Django secret key.
- Use an email provider's app password where required; do not use your normal account password.
- Configure the same Google OAuth client ID in the frontend environment file in the next step.
- Keep real credentials private. Never commit `.env` to Git.
- Email verification depends on working SMTP settings.
- ULTRON's configured Ollama chat and classification functions use the local Ollama service; they do not need an OpenAI API key.

### 4. Set Up the Database

From the repository root:

```powershell
cd backend
python manage.py migrate
```

This project uses SQLite for local development. Django creates the database file when migrations are applied.

### 5. Create an Administrator Account

Create a Django superuser:

```powershell
python manage.py createsuperuser
```

The application's role-based admin dashboard checks for the custom `ADMIN` role. A normal superuser may initially have the default `CUSTOMER` role, so update the account you just created.

Open the Django shell:

```powershell
python manage.py shell
```

Run the following, replacing `your-admin-username` with the username you created:

```python
from accounts.models import User

admin_user = User.objects.get(username="your-admin-username")
admin_user.role = User.Role.ADMIN
admin_user.is_email_verified = True
admin_user.is_active = True
admin_user.save()

exit()
```

You can now use this account with the application's Admin login flow.

### 6. Start the Backend

From the `backend` directory:

```powershell
python manage.py runserver
```

The backend will be available at:

- API base URL: `http://127.0.0.1:8000/api/v1/`
- Django admin: `http://127.0.0.1:8000/admin/`

Keep this terminal running.

### 7. Configure and Start the Frontend

Open a **second PowerShell terminal** and navigate to the frontend:

```powershell
cd path\to\AI-Powered-Ticket-Management-and-Customer-Service-System\frontend
```

Install frontend dependencies:

```powershell
npm install
```

Create `frontend/.env` and add your Google OAuth client ID:

```env
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id
```

Start the Vite development server:

```powershell
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

The frontend API service currently points to `http://127.0.0.1:8000/api/v1`. If you change the backend host or port, update `API_BASE_URL` in `frontend/src/services/api/api.js` to match.

#### Run frontend quality checks

From the `frontend/` directory, run the available checks:

```powershell
npm run lint
npm run build
```

`npm run lint` runs ESLint, and `npm run build` creates the production frontend bundle in `frontend/dist/`.

### 8. Set Up ULTRON AI

Install and start [Ollama](https://ollama.com/), then download the model used by the backend:

```powershell
ollama pull llama3.2:1b
```

Make sure Ollama is running and its local API is reachable at:

```text
http://localhost:11434
```

The backend calls Ollama locally for:
- ULTRON chat responses.
- Automatic customer-query category classification.

If Ollama is not running or the model is unavailable, these AI-powered features will not be able to respond.

## API Overview

All backend API routes are registered under `/api/v1/`.

### Authentication — `/api/v1/auth/`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `auth/customer/register/` | Register a customer |
| POST | `auth/customer/login/` | Customer login |
| GET | `auth/customer/verify-email/{uid}/{token}/` | Verify customer email |
| POST | `auth/agent/register/` | Register an agent |
| POST | `auth/agent/login/` | Agent login |
| GET | `auth/agent/verify-email/{uid}/{token}/` | Verify agent email |
| POST | `auth/admin/login/` | Admin login |
| GET | `auth/admin/verify-email/{uid}/{token}/` | Verify admin email |
| POST | `auth/google/login/` | Google sign-in |
| GET | `auth/admin/overview-stats/` | Admin overview statistics |
| GET | `auth/admin/customers/` | List customers (admin) |
| GET | `auth/admin/agents/` | List agents (admin) |

### Queries and Tickets — `/api/v1/`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `raise-query/` | Submit a customer query |
| GET | `pending-queries/` | List pending queries for agent workflow |
| GET | `all-queries/` | List queries for authorized admin workflow |
| GET | `my-queries/` | List the signed-in customer's queries |
| POST | `create-ticket/` | Convert a query into a ticket |
| GET | `all-tickets/` | List tickets for authorized admin workflow |
| GET | `my-tickets/` | List the signed-in customer's tickets |
| PATCH | `tickets/{ticket_id}/update-status/` | Update ticket status and add progress remarks |
| GET | `my-tickets/{ticket_id}/progress/` | View customer ticket progress |
| PATCH | `tickets/{ticket_id}/assign/` | Assign or reassign a ticket |
| GET | `agent/overview-stats/` | Agent overview statistics |
| GET | `agent/my-tickets/` | List agent's assigned tickets |
| GET | `agent/my-tickets/{ticket_id}/` | View agent ticket details |

The endpoints above are registered in the current Django URL configuration. Protected endpoints require JWT authentication and role-based permissions; request fields are validated by their corresponding serializers.

### FAQs — `/api/v1/faqs/`

| Method | Endpoint | Purpose |
|---|---|---|
| GET/POST | `faqs/` | List FAQs or create an FAQ (permission-dependent) |
| GET/POST | `faqs/categories/` | List or create FAQ categories |
| PATCH/DELETE | `faqs/categories/{category_id}/` | Update or delete an FAQ category (Admin) |
| POST | `faqs/{faq_id}/publish/` | Publish an FAQ |
| POST | `faqs/{faq_id}/unpublish/` | Unpublish an FAQ |
| GET/PATCH/DELETE | `faqs/{faq_id}/` | Retrieve or manage an FAQ |

### ULTRON AI — `/api/v1/ai/`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `ai/chat/` | Send a message to ULTRON |

Example request:

```json
{
  "message": "I am having trouble accessing my account."
}
```

Example successful response shape:

```json
{
  "success": true,
  "assistant": "ULTRON",
  "customer_message": "I am having trouble accessing my account.",
  "response": "..."
}
```

### Notifications — `/api/v1/`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `notifications/` | List notifications |
| PATCH | `notifications/{id}/read/` | Mark a notification as read |

Most dashboard endpoints require a valid JWT access token in the request header:

```http
Authorization: Bearer <access-token>
```

The API applies role and authentication permissions to protected operations. Public registration, login, email verification, Google login, and the current ULTRON chat view are configured separately.

## Authentication and Security

- The backend uses a custom Django user model with `ADMIN`, `AGENT`, and `CUSTOMER` roles.
- Protected API requests use JWT authentication.
- The frontend stores its authentication state in browser session storage.
- Email verification is part of customer and agent registration.
- CORS is configured for the local Vite origin `http://localhost:5173`.
- Never expose Django secret keys, SMTP credentials, Google client secrets, or other private credentials in source control.
- The included Django settings are for local development. Before production deployment, configure `DEBUG`, `ALLOWED_HOSTS`, HTTPS, secure cookies, production database settings, and appropriate CORS origins.

## Troubleshooting

| Problem | What to check |
|---|---|
| Backend cannot start because a module is missing | Activate the virtual environment and install `requirements.txt` plus the additional packages listed above. |
| Frontend cannot reach the API | Confirm Django is running and the API base URL in `frontend/src/services/api/api.js` is correct. |
| Browser reports a CORS error | Confirm the frontend origin matches the backend's `CORS_ALLOWED_ORIGINS` setting. |
| Verification email is not received | Check SMTP host, port, email address, app password, and spam folder. |
| Google sign-in fails | Confirm the same OAuth client ID is configured in root `.env` and `frontend/.env`, and that the frontend origin is allowed in Google Cloud settings. |
| ULTRON does not respond | Start Ollama, confirm the model is installed with `ollama list`, and check that the local Ollama API is available. |
| AI query category is not assigned | Check that Ollama is running and `llama3.2:1b` is available. |

## Future Enhancements

Potential areas for continued development include:

- Complete reporting and analytics views.
- Additional ticket workflow controls and audit features.
- Production deployment configuration.
- Automated backend and frontend tests.
- API documentation and expanded integration tests.

---

## License

No license has currently been specified for this repository. Unless a license is added, standard copyright restrictions apply.

## Author

**Ramesh Gandyala**

Project repository: [AI-Powered Ticket Management and Customer Service System](https://github.com/Ramesh-Gandyala/AI-Powered-Ticket-Management-and-Customer-Service-System)


## Repository Verification Notes

The setup and feature descriptions above were checked against the current `main` branch.

- Django loads the root-level `.env` file (the one beside `requirements.txt`).
- The backend currently registers `corsheaders` and uses Google token verification. However, the checked-in root `requirements.txt` does not currently include `django-cors-headers` or `google-auth`. Install them in a fresh environment with `pip install django-cors-headers google-auth`; add them to `requirements.txt` in a follow-up dependency maintenance change.
- The React API helper currently points to `http://127.0.0.1:8000/api/v1`, and Django CORS currently allows `http://localhost:5173`. Update both settings if your local ports or deployment domains differ.
- ULTRON chat and query classification call the local Ollama API at `http://localhost:11434/api/chat` and use `llama3.2:1b`.
- The current SQLite database is for development. Do not commit the local database or environment secrets.
- The ticket creation workflow initializes new tickets with `OPEN`; agents should move them to `IN_PROGRESS` when they begin working on them.

### Clean local startup checklist

1. Create and activate the Python virtual environment.
2. Install `requirements.txt` and the two additional packages noted above.
3. Create the root `.env` with a Django secret and any required Google/SMTP configuration.
4. Install and start Ollama, then pull `llama3.2:1b`.
5. Run `python manage.py migrate` from `backend/`.
6. Start Django with `python manage.py runserver`.
7. Run `npm install` and `npm run dev` from `frontend/`.
8. Open the Vite URL and sign in with an account having the appropriate application role.
