# Pose Extraction Backend

A complete Node.js Express backend application for processing images to extract keypoints using MediaPipe Pose, storing data in PostgreSQL and MongoDB, with automated daily backups.

## Features

- **MediaPipe Integration**: Extract 33 body keypoints from uploaded images
- **Dual Database Storage**: PostgreSQL for structured data, MongoDB for image storage
- **Full RESTful CRUD APIs**: Endpoints for keypoints and images
- **Automated Backups**: Daily cron job to export and zip both databases
- **Email Notifications**: Send backup ZIP as email attachment
- **Validation & Error Handling**: Comprehensive input validation and error handling
- **Logging**: Detailed application logging with Winston

## Tech Stack

- Node.js + Express
- PostgreSQL with Sequelize ORM
- MongoDB with Mongoose ODM
- MediaPipe Pose (Python)
- Multer for file uploads
- Joi for validation
- node-cron for scheduling
- archiver for ZIP creation
- SendGrid/Nodemailer for emails
- Winston for logging

## Prerequisites

- Node.js 18+
- Python 3.7+
- PostgreSQL
- MongoDB
- MediaPipe Python library

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Python Dependencies

```bash
pip install mediapipe opencv-python
```

### 3. Database Setup

#### PostgreSQL
1. Create a PostgreSQL database
2. Update `.env` with your database credentials

#### MongoDB
1. Ensure MongoDB is running
2. Update `.env` with your MongoDB URI

### 4. Environment Variables

Create a `.env` file based on the provided template:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# PostgreSQL Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pose_extraction_db
DB_USER=postgres
DB_PASSWORD=your_password
DB_DIALECT=postgres

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/pose_extraction_db

# Email Configuration (Choose either SendGrid or Nodemailer)
SENDGRID_API_KEY=your_sendgrid_api_key
EMAIL_SERVICE=SendGrid
# For Nodemailer, uncomment the following:
# EMAIL_SERVICE=Nodemailer
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_USER=your_email@gmail.com
# SMTP_PASS=your_app_password

# Email Recipient
BACKUP_EMAIL_RECIPIENT=recipient@example.com

# Cron Schedule (cron expression: seconds minutes hours day month dayOfWeek)
# Currently set to 11:59 PM daily
CRON_SCHEDULE=0 59 23 * * *

# MediaPipe Python Script Path
MEDIAPIPE_SCRIPT_PATH=./mediapipe_pose.py
```

### 5. Database Migration

Run the following command to sync the database schema:

```bash
npm run migrate
```

### 6. Start the Application

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## API Endpoints

### Image Processing

- `POST /api/extract-pose` - Upload image and extract pose keypoints

### Keypoints CRUD

- `POST /api/keypoints` - Create new keypoints record
- `GET /api/keypoints` - Get all keypoints
- `GET /api/keypoints/:id` - Get keypoints by ID
- `PUT /api/keypoints/:id` - Update keypoints by ID
- `DELETE /api/keypoints/:id` - Delete keypoints by ID

### Images CRUD

- `GET /api/images` - Get all images metadata
- `GET /api/images/:id` - Get image by ID
- `PUT /api/images/:id` - Update image metadata by ID
- `DELETE /api/images/:id` - Delete image by ID

## Database Schema

### PostgreSQL (Keypoints)

```sql
Table: keypoints
- id (UUID, Primary Key)
- image_id (String, Unique)
- keypoints (JSONB)
- timestamp (DateTime)
- created_at (DateTime)
- updated_at (DateTime)
```

### MongoDB (Images)

```javascript
Collection: images
- image_id (String, Unique)
- image_data (Buffer)
- metadata (Map)
- created_at (DateTime)
```

## Backup System

The application automatically backs up both databases daily at 11:59 PM. The backup process:

1. Exports PostgreSQL data to JSON
2. Exports MongoDB data to JSON
3. Creates a ZIP archive of both files
4. Sends the ZIP as an email attachment
5. Cleans up temporary files

To manually trigger a backup:

```bash
npm run backup
```

## Testing

Run tests with:

```bash
npm test
```

## License

MIT# backend
# backend
