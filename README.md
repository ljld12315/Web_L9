# Lab 9 - Node.js

This is a small Node.js and Express project for Lab 9.

## How to run

```bash
npm install
npm start
```

Open:

- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/api/course`
- `http://localhost:3000/courses`

## POST examples

Send JSON to `/submit`:

```json
{
  "name": "Student",
  "message": "Hello"
}
```

Add a course with `POST /courses`:

```json
{
  "id": "JS303",
  "title": "JavaScript",
  "year": 2026
}
```
