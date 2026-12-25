# AI-Powered Ticket Management and Customer Service System

A full-stack customer support application that brings customer queries, support tickets, FAQs, notifications, and AI-assisted support into one platform. Customers can submit and track queries, agents can turn queries into tickets and manage progress, and administrators can oversee users, tickets, and FAQs.

The application includes **ULTRON**, an AI support assistant powered locally by Ollama, and automatic classification of customer queries into support categories.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Roles and Workflows](#roles-and-workflows)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Reference](#api-reference)
- [Authentication and Permissions](#authentication-and-permissions)
- [Troubleshooting](#troubleshooting)
- [Known Development Notes](#known-development-notes)
- [License](#license)

## Overview

The system uses a role-based workflow:

1. A customer creates an account and verifies their email address.
2. The customer submits a support query from the customer dashboard.
3. The backend uses the local Ollama model to classify the query as Technical, Billing, Account, or General.
4. The query appears in the agent workflow for review.
5. An agent converts the query into a ticket. New tickets start with the **OPEN** status.
6. The assigned agent updates the ticket as work progresses and records remarks in ticket history.
7. Customers can review their queries, tickets, and ticket progress.
8. Administrators can review users and tickets and manage FAQ categories and FAQs.

The React frontend communicates with the Django REST API using the browser Fetch API.

## Features

### Authentication and accounts

- Role-based accounts: **ADMIN**, **AGENT**, and **CUSTOMER**.
- Customer and agent registration API endpoints.
- Email verification for registered customer and agent accounts.
- Separate login flows for administrators, agents, and customers.
- JWT access and refresh tokens through Django REST Framework SimpleJWT.
- Google sign-in through Google Identity Services and backend ID-token verification.
- The current web registration form creates customer accounts. Agent registration is available through the backend API.

### Customer features

- Customer dashboard and overview.
- Submit support queries.
- Automatic AI-assisted query categorization.
- View submitted queries and their status.
- View personal tickets and ticket progress history.
- Browse published FAQs.
- View notifications.
- Open the ULTRON support assistant.

### Agent features

- Agent dashboard and overview statistics.
- Review pending customer queries.
- Convert queries into tickets.
- View assigned tickets and ticket details.
- Update ticket status and add progress remarks.
- Browse published FAQs.
- View notifications and use ULTRON.

### Administrator features

- Admin dashboard and overview statistics.
- View customer and agent accounts.
- View all tickets.
- Assign or reassign tickets to agents.
- Create, update, publish, and unpublish FAQs.
- Manage FAQ categories.
- View notifications and use ULTRON.

### Ticket workflow

Supported ticket statuses:

- **OPEN** — initial status when a query is converted into a ticket.
- **IN_PROGRESS** — work has started.
- **RESOLVED** — the issue has been resolved.
- **CLOSED** — the ticket is closed.

Ticket progress records include the previous status, new status, user who made the update, remarks, and timestamp. Ticket identifiers are generated using the query category and a sequence number, for example, TMS-TECH-0001.

### Query categories

| Code | Category |
|---|---|
| TECH | Technical issues |
| BILL | Billing issues |
| ACC | Account issues |
| GEN | General enquiries |

### ULTRON AI

- Chat assistant for customer-support questions.
- Uses the local Ollama HTTP API.
- Configured model: **llama3.2:1b**.
- Automatic classification of customer queries into the four categories listed above.
- Chat endpoint accepts a message of up to 2,000 characters.

ULTRON chat and query classification require Ollama to be running locally. The configured Ollama workflows do not require an OpenAI API key.

## Roles and Workflows

| Role | Responsibilities |
|---|---|
| Admin | Monitor the platform, view customers and agents, manage tickets and FAQ content, and assign tickets. |
| Agent | Review pending queries, create tickets, manage assigned tickets, and update ticket progress. |
| Customer | Register, verify an email address, submit queries, track tickets, browse FAQs, and use ULTRON. |

### Query-to-ticket lifecycle

    Customer submits a query
              |
              v
    Backend classifies the query with Ollama
              |
              v
    Query is available in the agent workflow
              |
              v
    Agent reviews the query and creates a ticket
              |
              v
    Ticket is created with OPEN status
              |
              v
    Agent starts work and changes status to IN_PROGRESS
              |
              v
    Agent records progress until RESOLVED or CLOSED
              |
              v
    Customer views ticket status and progress history

## Technology Stack

### Frontend

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Lucide React
- Recharts
- Fetch API
- @react-oauth/google

### Backend

- Python
- Django 6.1
- Django REST Framework
- Django REST Framework SimpleJWT
- SQLite for local development
- python-dotenv
- Requests
- django-cors-headers
- google-auth

### AI

- Ollama
- llama3.2:1b

## Architecture

    Browser
      |
      | React application / JSON requests
      | JWT Bearer token for protected endpoints
      v
    Django REST Framework
      |
      +-- accounts       - custom user model and authentication
      +-- tickets        - customer queries, tickets, assignment, progress
      +-- FAQs           - FAQ categories and FAQ publishing
      +-- notifications - user notifications
      +-- ai_support     - ULTRON chat and query classification
      |
      +----------------------+
      |                      |
      v                      v
    SQLite database       Ollama local API
    users, queries,       llama3.2:1b
    tickets, FAQs,
    progress, alerts

## Repository Structure

    AI-Powered-Ticket-Management-and-Customer-Service-System/
    |
    +-- backend/
    |   +-- accounts/       # User model, registration, login, Google authentication
    |   +-- tickets/        # Queries, tickets, assignment, ticket progress
    |   +-- FAQs/           # FAQ categories, FAQ management and publishing
    |   +-- ai_support/     # ULTRON chat and query classification
    |   +-- notifications/  # Notification APIs
    |   +-- config/         # Django settings and root URL configuration
    |   +-- manage.py
    |
    +-- frontend/
    |   +-- public/
    |   +-- src/
    |       +-- components/ # Shared UI and role-based dashboard components
    |       +-- context/    # Authentication context
    |       +-- layouts/    # Public layouts
    |       +-- pages/      # Public, authentication and dashboard pages
    |       +-- routes/     # Protected routes
    |       +-- services/   # API and authentication services
    |   +-- package.json
    |   +-- vite.config.js
    |
    +-- requirements.txt
    +-- README.md

## Prerequisites

Install the following:

- Python version supported by Django 6.1 (Python 3.12 or later).
- Node.js version supported by the installed Vite release (Node.js 20.19+ or 22.12+).
- npm.
- Git.
- Ollama, required for ULTRON and automatic query classification.
- A Google OAuth Client ID, if Google sign-in is to be enabled.
- SMTP credentials, if email verification messages are to be delivered through an SMTP provider.

## Installation

The following commands use Windows PowerShell.

### 1. Clone the repository

    git clone https://github.com/Ramesh-Gandyala/AI-Powered-Ticket-Management-and-Customer-Service-System.git
    cd AI-Powered-Ticket-Management-and-Customer-Service-System

### 2. Create a Python virtual environment

Run from the repository root:

    python -m venv environment
    .\environment\Scripts\Activate.ps1

Install the packages listed in the root requirements file:

    pip install -r requirements.txt

The current backend imports **django-cors-headers** and **google-auth**, but these packages are not included in the checked-in requirements.txt. Install them separately:

    pip install django-cors-headers google-auth

### 3. Configure backend environment variables

Create a file named **.env** in the repository root, beside requirements.txt.

Example:

    DJANGO_SECRET_KEY=replace-with-a-long-random-secret-key
    GOOGLE_CLIENT_ID=your-google-oauth-client-id

    EMAIL_HOST=smtp.gmail.com
    EMAIL_PORT=587
    EMAIL_HOST_USER=your-email@example.com
    EMAIL_HOST_PASSWORD=your-email-app-password

    OPENAI_API_KEY=

Notes:

- Generate a private Django secret key. Do not use the example value.
- Use an email provider app password where required.
- The backend reads this root-level .env file.
- GOOGLE_CLIENT_ID is used by backend Google ID-token verification.
- Email verification requires valid SMTP configuration.
- OPENAI_API_KEY is not required for the currently configured Ollama chat and classification workflows.
- Never commit environment files or credentials.

### 4. Configure the frontend environment

Create **frontend/.env.local** (or **frontend/.env**) beside the frontend package.json:

    VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id

Use the same Google OAuth client ID configured for the backend. In Google Cloud Console, configure the authorized JavaScript origin for the frontend origin you use, such as http://localhost:5173.

Restart the Vite development server after changing frontend environment variables. Do not commit the environment file.

### 5. Set up the database

From the repository root:

    cd backend
    python manage.py migrate

The development configuration uses SQLite. Django creates the database file when migrations are applied.

### 6. Create an administrator account

Create a Django superuser:

    python manage.py createsuperuser

The application's role-based dashboard checks the custom **ADMIN** role. A newly created superuser may still have the default **CUSTOMER** role. Update the account in the Django shell:

    python manage.py shell

Then run:

    from accounts.models import User

    admin_user = User.objects.get(username="your-admin-username")
    admin_user.role = User.Role.ADMIN
    admin_user.is_email_verified = True
    admin_user.is_active = True
    admin_user.save()

    exit()

Replace the username with the one created in the previous step. Use this account with the Admin login option.

### 7. Install and start the frontend

Open a second PowerShell terminal and navigate to the frontend directory:

    cd path\to\AI-Powered-Ticket-Management-and-Customer-Service-System\frontend

Install dependencies:

    npm install

Start the Vite development server:

    npm run dev

Open the local URL printed by Vite, normally http://localhost:5173.

The frontend API helper currently uses:

    http://127.0.0.1:8000/api/v1

If the backend host or port changes, update **API_BASE_URL** in **frontend/src/services/api/api.js**.

### 8. Start the backend

In the first terminal, from the **backend/** directory:

    python manage.py runserver

The backend is available at:

- API base: http://127.0.0.1:8000/api/v1/
- Django admin: http://127.0.0.1:8000/admin/

Keep both development servers running while using the application.

### 9. Set up ULTRON

Install [Ollama](https://ollama.com/) and pull the configured model:

    ollama pull llama3.2:1b

Ensure Ollama is running and its local API is reachable at:

    http://localhost:11434

The backend sends chat and classification requests to the Ollama chat API. If Ollama is stopped or the model is unavailable, ULTRON and automatic categorization will not work.

## API Reference

All routes below are relative to **http://127.0.0.1:8000/api/v1/**. For example, the full path for the customer login endpoint is **/api/v1/auth/customer/login/**.

### Authentication — auth/

| Method | Endpoint | Description |
|---|---|---|
| POST | auth/customer/register/ | Register a customer account and send verification email. |
| POST | auth/customer/login/ | Customer login. |
| GET | auth/customer/verify-email/{uid}/{token}/ | Verify customer email. |
| POST | auth/agent/register/ | Register an agent account and send verification email. |
| POST | auth/agent/login/ | Agent login. |
| GET | auth/agent/verify-email/{uid}/{token}/ | Verify agent email. |
| POST | auth/admin/login/ | Admin login. |
| GET | auth/admin/verify-email/{uid}/{token}/ | Admin email verification endpoint. |
| POST | auth/google/login/ | Verify a Google ID token and sign in. |
| GET | auth/admin/overview-stats/ | Admin overview statistics. |
| GET | auth/admin/customers/ | List customers (Admin). |
| GET | auth/admin/agents/ | List agents (Admin). |

### Queries and tickets — root API

| Method | Endpoint | Description |
|---|---|---|
| POST | raise-query/ | Submit a customer query. |
| GET | pending-queries/ | List pending queries for the agent workflow. |
| GET | all-queries/ | List queries for the authorized administrative workflow. |
| GET | my-queries/ | List the signed-in customer's queries. |
| POST | create-ticket/ | Convert a query into a ticket. |
| GET | all-tickets/ | List tickets for the authorized administrative workflow. |
| GET | my-tickets/ | List the signed-in customer's tickets. |
| PATCH | tickets/{ticket_id}/update-status/ | Update ticket status and add progress remarks. |
| GET | my-tickets/{ticket_id}/progress/ | Retrieve a customer's ticket progress history. |
| PATCH | tickets/{ticket_id}/assign/ | Assign or reassign a ticket. |
| GET | agent/overview-stats/ | Agent overview statistics. |
| GET | agent/my-tickets/ | List tickets assigned to the signed-in agent. |
| GET | agent/my-tickets/{ticket_id}/ | Retrieve an assigned ticket's details. |

### FAQs — faqs/

| Method | Endpoint | Description |
|---|---|---|
| GET | faqs/ | List FAQs visible to the signed-in user. |
| POST | faqs/ | Create an FAQ (permission-dependent). |
| GET/POST | faqs/categories/ | List or create FAQ categories. |
| PATCH/DELETE | faqs/categories/{category_id}/ | Update or delete an FAQ category (Admin). |
| GET/PATCH/DELETE | faqs/{faq_id}/ | Retrieve, update, or delete an FAQ (permission-dependent). |
| POST | faqs/{faq_id}/publish/ | Publish an FAQ (Admin). |
| POST | faqs/{faq_id}/unpublish/ | Unpublish an FAQ (Admin). |

### ULTRON — ai/

| Method | Endpoint | Description |
|---|---|---|
| POST | ai/chat/ | Send a message to ULTRON. |

Example request body:

    {
      "message": "I am having trouble accessing my account."
    }

Example successful response shape:

    {
      "success": true,
      "assistant": "ULTRON",
      "customer_message": "I am having trouble accessing my account.",
      "response": "..."
    }

The chat endpoint is configured with AllowAny permission and validates that the message is non-empty and no longer than 2,000 characters.

### Notifications — root API

| Method | Endpoint | Description |
|---|---|---|
| GET | notifications/ | List notifications for the authenticated user. |
| PATCH | notifications/{id}/read/ | Mark a notification as read. |

Protected endpoints use the JWT access token in the request header:

    Authorization: Bearer <access-token>

The backend applies authentication and role permissions to protected operations. Public registration, login, email verification, Google login, and ULTRON chat are configured separately.

## Authentication and Permissions

- The custom Django user model defines **ADMIN**, **AGENT**, and **CUSTOMER** roles.
- Customer and agent registration create inactive accounts and send email verification links.
- Customer and agent login require an active account and a verified email address.
- Admin login also checks the account role, active state, and email verification.
- Google login verifies an ID token on the backend. New Google-authenticated accounts are created with the default customer role; existing supported accounts retain their assigned role and must satisfy the backend account checks.
- Protected API requests use JWT authentication with the Bearer scheme.
- The frontend stores its authentication data in session storage under the **tms_auth** key.
- CORS currently allows **http://localhost:5173**. Update the backend CORS configuration if the frontend origin changes.
- The checked-in Django settings have **DEBUG = True** and **ALLOWED_HOSTS = []**. They are development settings, not production-ready.

Before deployment, configure a secure secret key, DEBUG=False, appropriate ALLOWED_HOSTS and CORS origins, HTTPS, secure cookies, production database settings, email delivery, and suitable logging and monitoring.

## Troubleshooting

| Problem | Checks |
|---|---|
| Backend reports a missing Python module | Activate the virtual environment, install requirements.txt, and install django-cors-headers and google-auth as noted above. |
| Frontend cannot reach the API | Confirm Django is running and API_BASE_URL in frontend/src/services/api/api.js matches the backend address. |
| Browser reports a CORS error | Confirm the browser origin is listed in CORS_ALLOWED_ORIGINS in backend/config/settings.py. |
| Verification email is not received | Check root .env SMTP settings, provider app password, and spam folder. |
| Google sign-in fails | Check that the frontend and backend use the same client ID and that the frontend origin is authorized in Google Cloud Console. |
| ULTRON does not respond | Start Ollama, check the local API, and confirm llama3.2:1b is installed with ollama list. |
| Query category is not assigned | Check that Ollama is running and the configured model is available. |
| Login is rejected after registration | Open the email verification link before trying to sign in. |

## Known Development Notes

- The root requirements.txt currently omits django-cors-headers and google-auth even though the backend imports them. They are documented as separate installation commands above; consider adding and pinning them in a dependency-maintenance change.
- The frontend API base URL is currently hard-coded to http://127.0.0.1:8000/api/v1.
- Backend CORS currently allows http://localhost:5173. A frontend opened through a different hostname or tunnel may require a corresponding CORS update.
- SQLite is configured for local development. Choose and configure a production database before deployment.
- Automated backend and frontend test coverage should be expanded. The frontend package provides lint and build scripts.

## Local Quality Checks

From **frontend/**:

    npm run lint
    npm run build

From **backend/**:

    python manage.py check
    python manage.py test

## License

No license has been specified for this repository. Unless a license is added, standard copyright restrictions apply.

## Author

**Ramesh Gandyala**

Repository: [AI-Powered Ticket Management and Customer Service System](https://github.com/Ramesh-Gandyala/AI-Powered-Ticket-Management-and-Customer-Service-System)
