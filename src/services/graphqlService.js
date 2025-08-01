// GraphQL service for AEM Content Fragments integration

const AEM_GRAPHQL_ENDPOINT = process.env.REACT_APP_AEM_GRAPHQL_ENDPOINT || 'http://localhost:4502/content/graphql/global/endpoint.json';

// GraphQL query for CourseModel content fragments
const COURSE_FRAGMENTS_QUERY = `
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
`;

// GraphQL query for single course fragment
const COURSE_FRAGMENT_QUERY = `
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
`;

class GraphQLService {
  constructor() {
    this.endpoint = AEM_GRAPHQL_ENDPOINT;
  }

  async executeQuery(query, variables = {}) {
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          query,
          variables
        })
      });

      if (!response.ok) {
        throw new Error(`GraphQL request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.errors) {
        throw new Error(`GraphQL errors: ${data.errors.map(e => e.message).join(', ')}`);
      }

      return data.data;
    } catch (error) {
      console.error('GraphQL service error:', error);
      throw error;
    }
  }

  async getCourseFragments() {
    try {
      const data = await this.executeQuery(COURSE_FRAGMENTS_QUERY);
      return data.courseModelList.items || [];
    } catch (error) {
      console.error('Failed to fetch course fragments:', error);
      return [];
    }
  }

  async getCourseFragment(path) {
    try {
      const data = await this.executeQuery(COURSE_FRAGMENT_QUERY, { path });
      return data.courseModelByPath;
    } catch (error) {
      console.error('Failed to fetch course fragment:', error);
      return null;
    }
  }

  // Transform AEM content fragment to course format
  transformCourseFragment(fragment) {
    if (!fragment) return null;

    return {
      id: fragment._path,
      title: fragment.name,
      description: fragment.description,
      enrollStartDate: fragment.enrollStartDate,
      enrollEndDate: fragment.enrollEndDate,
      bannerImage: fragment.bannerImage,
      relevantFiles: fragment.relevantFiles || [],
      category: 'AEM Course', // Default category for AEM courses
      level: 'Intermediate', // Default level
      duration: 'Self-paced', // Default duration
      createdAt: fragment.enrollStartDate || new Date().toISOString(),
      source: 'aem'
    };
  }

  // Check if enrollment is currently open
  isEnrollmentOpen(fragment) {
    if (!fragment.enrollStartDate || !fragment.enrollEndDate) {
      return true; // If no dates specified, enrollment is open
    }

    const now = new Date();
    const startDate = new Date(fragment.enrollStartDate);
    const endDate = new Date(fragment.enrollEndDate);

    return now >= startDate && now <= endDate;
  }
}

export default new GraphQLService(); 