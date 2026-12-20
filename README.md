# Contacts API

Nurbayev Murager, SE-2532  
Web Technologies 2, Assignment 1  
Student ID last digit 8, variant 8 (Contacts)

## Run

Use Node.js 22 LTS or a newer LTS release with npm. From the project folder run

```sh
npm install
npm start
```

Open http://localhost:3000/ for the API information. Stop the server with Ctrl+C.
For automatic restarts while editing, use `npm run dev`. The server reads the
`PORT` environment variable and defaults to 3000.

## Requests

Run these examples in Git Bash or Bash. Copy the ID from the POST response
and set `id='the-returned-id'` before using the single-contact routes.

| Method | Path | Example |
| --- | --- | --- |
| GET | / | `curl -i http://localhost:3000/` |
| GET | /api/contacts | `curl -i http://localhost:3000/api/contacts` |
| POST | /api/contacts | `curl -i -X POST http://localhost:3000/api/contacts -H 'Content-Type: application/json' -d '{"name":"Mira","email":"mira@example.com","group":"friends"}'` |
| GET | /api/contacts/:id | `curl -i "http://localhost:3000/api/contacts/$id"` |
| PUT | /api/contacts/:id | `curl -i -X PUT "http://localhost:3000/api/contacts/$id" -H 'Content-Type: application/json' -d '{"name":"Mira Ali","email":"m.ali@example.com"}'` |
| PATCH | /api/contacts/:id | `curl -i -X PATCH "http://localhost:3000/api/contacts/$id" -H 'Content-Type: application/json' -d '{"phone":"555-0100"}'` |
| DELETE | /api/contacts/:id | `curl -i -X DELETE "http://localhost:3000/api/contacts/$id"` |

Filter by exact group name, ignoring case, with
`curl -i 'http://localhost:3000/api/contacts?group=FRIENDS'`.

POST and PUT require a nonblank `name` and an `email` containing `@`.
The optional fields are `phone` (string) and `group` (`family`, `friends`, or `work`).
PUT removes omitted optional fields. PATCH preserves them. The server generates
`id`, `createdAt` and `updatedAt` and ignores unknown fields.

## Postman

Import `postman/assignment1.postman_collection.json` and run it in order.
Change the collection variable `baseUrl` if you use a different port.
The POST request saves the new ID as `contactId`. The collection updates
and deletes that test contact, leaving the five sample contacts intact.
It also checks invalid JSON, validation errors, a missing ID and a disallowed method.

## Code

1. `src/server.js` starts the HTTP server and logs each completed response.
2. `src/router.js` matches the method and URL and selects a handler.
3. `src/handlers.js` implements the endpoints. PUT and PATCH share the update function.
4. `src/utils.js` reads the request stream and sends JSON responses.
5. `src/validate.js` checks the fields and collects validation errors.
6. `src/storage.js` reads and writes `data/contacts.json`. It queues writes so that simultaneous requests do not overwrite each other.

## AI usage

OpenAI Codex helped design and implement the API, generate sample data, prepare
the Postman collection and this README, and run HTTP tests.
