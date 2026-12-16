# Employee Data Entry & Search Portal

A lightweight, static web application for adding and retrieving employee records in real time, powered by **Supabase** and deployed on **Vercel**.

## Features

- **Add Employee:** Insert new employee records (`id`, `name`, `salary`) into a PostgreSQL database with client-side input validation.
- **Find Employee:** Search and display existing employee details by ID.
- **Responsive UI:** Centered card-based layout with a full-screen background.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend / Database:** Supabase (`@supabase/supabase-js` v2)
- **Hosting:** Netlify

## Project Structure

```text
├── index.html        # Main UI structure and styling
├── script.js         # Supabase connection, insert, and fetch logic
├── background.jpg    # Background image asset
└── README.md         # Project documentation
Project Link_ [empdataentry.netlify.app](https://empdataentry.netlify.app/)
