// This file demonstrates a Singleton pattern for a database client.
// In a real application, you would use a library like 'pg' (node-postgres).
// The connection details would come from environment variables.

// Mock client for demonstration purposes.
class MockDbClient {
  private connectionTime: Date;

  constructor() {
    this.connectionTime = new Date();
    console.log(`[DB Singleton] Mock Database Client instantiated at ${this.connectionTime.toISOString()}`);
    // In a real scenario, this is where you would establish the connection:
    // this.pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }

  query(sql: string, params: any[] = []) {
    console.log(`[DB Singleton] Executing query: ${sql} with params: ${JSON.stringify(params)}`);
    // Simulating a query execution
    return Promise.resolve({
      rows: [],
      rowCount: 0,
    });
  }

  getConnectionTime() {
    return this.connectionTime;
  }
}


// The Singleton implementation
class Database {
  private static instance: MockDbClient;

  private constructor() {
    // Private constructor to prevent direct instantiation
  }

  public static getInstance(): MockDbClient {
    if (!Database.instance) {
      Database.instance = new MockDbClient();
    }
    return Database.instance;
  }
}

// Export a single instance of the database client.
// Any part of the application that imports 'db' will get the same instance.
export const db = Database.getInstance();
