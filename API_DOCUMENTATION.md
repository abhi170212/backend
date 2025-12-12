# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### Image Processing

#### Upload Image and Extract Pose

- **URL**: `/extract-pose`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`
- **Description**: Upload an image file, extract pose keypoints using MediaPipe, save image to MongoDB, and keypoints to PostgreSQL

##### Request

Form Data:
- `image` (file): Image file to process (JPEG, PNG, etc.)

##### Response

Success (201):
```json
{
  "message": "Image processed successfully",
  "image_id": "image-filename-uuid",
  "keypoints": [
    {
      "x": 0.5,
      "y": 0.3,
      "z": 0.1,
      "visibility": 0.9
    }
    // ... 33 keypoints total
  ]
}
```

Error (400):
```json
{
  "error": "No file uploaded"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

### Keypoints CRUD

#### Create Keypoints

- **URL**: `/keypoints`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Description**: Create a new keypoints record

##### Request

Body:
```json
{
  "image_id": "unique-image-id",
  "keypoints": [
    {
      "x": 0.5,
      "y": 0.3,
      "z": 0.1,
      "visibility": 0.9
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z" (optional)
}
```

##### Response

Success (201):
```json
{
  "id": "uuid-generated-id",
  "image_id": "unique-image-id",
  "keypoints": [
    {
      "x": 0.5,
      "y": 0.3,
      "z": 0.1,
      "visibility": 0.9
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

Error (400):
```json
{
  "error": "Validation error details"
}
```

Error (409):
```json
{
  "error": "Keypoint with this image_id already exists"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Get All Keypoints

- **URL**: `/keypoints`
- **Method**: `GET`
- **Description**: Retrieve all keypoints records

##### Response

Success (200):
```json
[
  {
    "id": "uuid-generated-id",
    "image_id": "unique-image-id",
    "keypoints": [
      {
        "x": 0.5,
        "y": 0.3,
        "z": 0.1,
        "visibility": 0.9
      }
    ],
    "timestamp": "2023-01-01T00:00:00.000Z",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
  }
]
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Get Keypoints by ID

- **URL**: `/keypoints/:id`
- **Method**: `GET`
- **Description**: Retrieve a specific keypoints record by ID

##### Response

Success (200):
```json
{
  "id": "uuid-generated-id",
  "image_id": "unique-image-id",
  "keypoints": [
    {
      "x": 0.5,
      "y": 0.3,
      "z": 0.1,
      "visibility": 0.9
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

Error (400):
```json
{
  "error": "Invalid ID format"
}
```

Error (404):
```json
{
  "error": "Keypoint not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Update Keypoints

- **URL**: `/keypoints/:id`
- **Method**: `PUT`
- **Content-Type**: `application/json`
- **Description**: Update a specific keypoints record by ID

##### Request

Body:
```json
{
  "keypoints": [
    {
      "x": 0.6,
      "y": 0.4,
      "z": 0.2,
      "visibility": 0.8
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z" (optional)
}
```

##### Response

Success (200):
```json
{
  "id": "uuid-generated-id",
  "image_id": "unique-image-id",
  "keypoints": [
    {
      "x": 0.6,
      "y": 0.4,
      "z": 0.2,
      "visibility": 0.8
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z",
  "createdAt": "2023-01-01T00:00:00.000Z",
  "updatedAt": "2023-01-01T00:00:00.000Z"
}
```

Error (400):
```json
{
  "error": "Validation error details"
}
```

Error (404):
```json
{
  "error": "Keypoint not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Delete Keypoints

- **URL**: `/keypoints/:id`
- **Method**: `DELETE`
- **Description**: Delete a specific keypoints record by ID

##### Response

Success (204):
No content

Error (400):
```json
{
  "error": "Invalid ID format"
}
```

Error (404):
```json
{
  "error": "Keypoint not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

### Images CRUD

#### Get All Images Metadata

- **URL**: `/images`
- **Method**: `GET`
- **Description**: Retrieve metadata for all images (excludes binary image data)

##### Response

Success (200):
```json
[
  {
    "image_id": "unique-image-id",
    "metadata": {
      "originalName": "image.jpg",
      "mimeType": "image/jpeg",
      "size": "123456"
    },
    "created_at": "2023-01-01T00:00:00.000Z"
  }
]
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Get Image by ID

- **URL**: `/images/:id`
- **Method**: `GET`
- **Description**: Retrieve a specific image by ID (binary data)

##### Response

Success (200):
Binary image data with appropriate Content-Type header

Error (400):
```json
{
  "error": "Invalid ID format"
}
```

Error (404):
```json
{
  "error": "Image not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Update Image Metadata

- **URL**: `/images/:id`
- **Method**: `PUT`
- **Content-Type**: `application/json`
- **Description**: Update metadata for a specific image by ID

##### Request

Body:
```json
{
  "metadata": {
    "customField": "customValue"
  }
}
```

##### Response

Success (200):
```json
{
  "image_id": "unique-image-id",
  "metadata": {
    "originalName": "image.jpg",
    "mimeType": "image/jpeg",
    "size": "123456",
    "customField": "customValue"
  },
  "created_at": "2023-01-01T00:00:00.000Z"
}
```

Error (400):
```json
{
  "error": "Invalid ID format"
}
```

Error (404):
```json
{
  "error": "Image not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```

#### Delete Image

- **URL**: `/images/:id`
- **Method**: `DELETE`
- **Description**: Delete a specific image by ID (also deletes associated keypoints)

##### Response

Success (204):
No content

Error (400):
```json
{
  "error": "Invalid ID format"
}
```

Error (404):
```json
{
  "error": "Image not found"
}
```

Error (500):
```json
{
  "error": "Internal server error"
}
```