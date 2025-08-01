# AEM (Adobe Experience Manager) Integration

This course management app now integrates with AEM Content Fragments via GraphQL to display courses from your AEM instance.

## Features

### ✅ **AEM Integration**
- **GraphQL Service**: Fetches course data from AEM Content Fragments
- **CourseModel Support**: Works with AEM CourseModel content fragments
- **Enrollment Dates**: Respects enrollStartDate and enrollEndDate from AEM
- **Course Materials**: Displays relevantFiles from AEM
- **Banner Images**: Shows bannerImage from AEM content fragments

### ✅ **Dashboard Updates**
- **Removed "Total Courses"**: No longer shows total course count to learners
- **Focus on Enrollment**: Shows only enrolled, completed, and progress stats
- **AEM Course Display**: Shows courses from AEM with enrollment dates

### ✅ **Course Management**
- **Enrollment Validation**: Checks enrollment dates before allowing enrollment
- **Course Materials**: Displays downloadable files from AEM
- **Enrollment Status**: Shows "Enrollment Closed" when outside enrollment period

## AEM Content Fragment Model

The app expects AEM Content Fragments with the following structure:

```json
{
  "_path": "/content/dam/course-fragments/course-1",
  "name": "Course Title",
  "description": "Course description",
  "enrollStartDate": "2024-01-01T00:00:00Z",
  "enrollEndDate": "2024-12-31T23:59:59Z",
  "bannerImage": {
    "_path": "/content/dam/images/banner.jpg",
    "url": "https://aem-instance.com/content/dam/images/banner.jpg",
    "alt": "Course Banner"
  },
  "relevantFiles": [
    {
      "_path": "/content/dam/files/material.pdf",
      "url": "https://aem-instance.com/content/dam/files/material.pdf",
      "title": "Course Material",
      "description": "PDF document"
    }
  ]
}
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# AEM GraphQL Configuration
REACT_APP_AEM_GRAPHQL_ENDPOINT=http://your-aem-instance:4502/content/graphql/global/endpoint.json
```

### AEM Setup

1. **Enable GraphQL in AEM**:
   - Go to AEM Tools > GraphQL
   - Create a new endpoint for your site
   - Enable the CourseModel content fragment model

2. **Create Content Fragments**:
   - Create CourseModel content fragments in AEM
   - Add courses with proper enrollment dates
   - Upload banner images and relevant files

3. **Configure CORS** (if needed):
   - Allow your React app domain in AEM CORS configuration

## GraphQL Queries

The app uses these GraphQL queries:

### Get All Courses
```graphql
query GetCourseFragments {
  courseModelList {
    items {
      _path
      name
      description
      enrollStartDate
      enrollEndDate
      bannerImage {
        _path
        url
        alt
      }
      relevantFiles {
        _path
        url
        title
        description
      }
    }
  }
}
```

### Get Single Course
```graphql
query GetCourseFragment($path: String!) {
  courseModelByPath(_path: $path) {
    _path
    name
    description
    enrollStartDate
    enrollEndDate
    bannerImage {
      _path
      url
      alt
    }
    relevantFiles {
      _path
      url
      title
      description
    }
  }
}
```

## Fallback Behavior

If AEM is not available or GraphQL fails:
- App falls back to localStorage courses
- Manual courses (added by authors) continue to work
- Error messages are logged to console

## Testing

1. **Start with AEM**: Set up AEM with course fragments
2. **Test Enrollment**: Try enrolling in courses with different date ranges
3. **Check Materials**: Verify course materials are displayed correctly
4. **Fallback Test**: Disconnect AEM to test fallback behavior

## Troubleshooting

### Common Issues

1. **CORS Errors**: Configure AEM CORS settings
2. **GraphQL Endpoint Not Found**: Verify endpoint URL and AEM configuration
3. **Authentication Required**: Add AEM credentials to environment variables
4. **Content Fragment Model Not Found**: Ensure CourseModel is enabled in AEM

### Debug Mode

Enable debug logging by adding to your browser console:
```javascript
localStorage.setItem('debug', 'true');
```

This will show detailed GraphQL requests and responses in the console. 