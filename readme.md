# fsd-sn-71-mongodb-crud-queries-Student Management Console

A streamlined Node.js and Express REST API backend built to execute fundamental CRUD operations on a MongoDB Atlas database cluster. This repository serves as a practical implementation for managing structured student profile documents.

## Core Capabilities
* **Create**: Register new student entities into the collection using JSON request data payloads.
* **Read**: Fetch a comprehensive list of all student document details available in the database.
* **Update**: Match specific records using student roll numbers and update parameter definitions.
* **Delete**: Remove obsolete or erroneous student profile records seamlessly from the collection.

## Setup Instructions

1. **Clone the Repository:**
   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   cd fsd-sn-71-mongodb-crud-queries-Student-Management-Console
   ```

2. **Install Project Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Parameters:**
   Create a `.env` file in the root folder directory and replace the placeholders with your personal database credentials:
   ```env
   PORT=your id
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>.mongodb.net/<database-name>?retryWrites=true&w=majority
   ```
   *(Note: The `.env` file is excluded from version control systems for security reasons).*

4. **Boot Up the Development Server:**
   ```bash
   npm run dev
   ```

## Endpoint Overview

| Action | HTTP Method | Endpoint Path | Sample Body Context |
| :--- | :--- | :--- | :--- |
| **Create Student** | `POST` | `/students` | `{"name": "Anand", "age": 21, "course": "CS", "rollNumber": "S101"}` |
| **Get All Students** | `GET` | `/students` | *None* |
| **Update Record** | `PUT` | `/students/:rollNumber` | `{"age": 22}` |
| **Remove Record** | `DELETE` | `/students/:rollNumber` | *None* |
