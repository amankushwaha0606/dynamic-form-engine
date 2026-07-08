# Dynamic Form Engine

A form renderer that builds and validates forms entirely from a JSON schema fetched from the server — no form is hand-coded in JSX. Add a field to the schema (including nested groups) and it renders, validates, and submits without touching the frontend.

## How it works

1. The client fetches a form definition (`fields` + `validationSchema`) from `GET /api/forms/:formId`.
2. `DynamicForm` walks the field list and renders the right input for each `type` (text, email, password, number, date, textarea, select, checkbox, radio, or a nested `group`).
3. Field values are kept in one state object, addressed by dot-notation path (e.g. `address.location.city`), so arbitrarily nested groups don't need special-cased state.
4. Validation rules (`required`, `minLength`, `maxLength`, `min`, `max`, `pattern`) run on blur and on submit, keyed by the same dot-notation path.
5. Submissions are posted to `POST /api/forms/:formId/submissions` and stored alongside the form definition in SQLite.

## Tech Stack

- **Client**: React 19, Vite, Tailwind CSS 4
- **Server**: Express 5, better-sqlite3 (WAL mode)

## Project Structure

```
src/
├── components/
│   ├── form/
│   │   ├── DynamicForm.jsx   # top-level renderer + submit handling
│   │   ├── FormField.jsx     # maps a field's `type` to a UI component
│   │   └── FormGroup.jsx     # recursive nested-group renderer
│   └── ui/                   # presentational inputs (Input, Select, Checkbox, RadioGroup, Textarea, Button, ErrorMessage)
├── hooks/
│   └── useFormValidation.js  # rule-based validation, keyed by field path
└── utils/
    └── formUtils.js          # dot-notation get/set for nested form state

server/
└── src/
    ├── db/
    │   ├── database.js       # SQLite schema (forms, submissions)
    │   └── seed.js           # seeds a sample "user-registration" schema
    ├── controllers/formController.js
    └── routes/formRoutes.js
```

## Getting Started

### 1. Start the server

```bash
cd server
npm install
npm run seed   # seeds the sample "user-registration" form
npm start       # runs on http://localhost:3001
```

### 2. Start the client

```bash
npm install
npm run dev     # runs on http://localhost:5173, proxies /api to :3001
```

Open `http://localhost:5173` — the form is entirely generated from what `seed.js` inserted into SQLite.

## Adding a new form

Insert a row into the `forms` table with a `schema` (field list) and `validation_schema` (rules keyed by field path), matching the shape in `server/src/db/seed.js`. No client changes needed as long as every field `type` is one already handled by `FormField`.
