import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DatabasePage() {
    return (
        <div className="container mx-auto py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-headline font-bold">Database Maestro</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    Learn advanced PostgreSQL concepts. Explore examples of CRUD operations, JOINs, indexing, and query optimization.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>PostgreSQL Techniques</CardTitle>
                    <CardDescription>Select a topic to see example queries and explanations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="crud" className="w-full">
                        <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="crud">CRUD</TabsTrigger>
                            <TabsTrigger value="joins">JOINs</TabsTrigger>
                            <TabsTrigger value="indexing">Indexing</TabsTrigger>
                            <TabsTrigger value="optimization">Optimization</TabsTrigger>
                        </TabsList>
                        <TabsContent value="crud">
                            <CrudTab />
                        </TabsContent>
                        <TabsContent value="joins">
                            <JoinsTab />
                        </TabsContent>
                        <TabsContent value="indexing">
                            <IndexingTab />
                        </TabsContent>
                        <TabsContent value="optimization">
                            <OptimizationTab />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}

function CrudTab() {
    return (
        <div className="space-y-4 pt-4">
            <h3 className="font-semibold text-lg">CRUD Operations</h3>
            <p className="text-muted-foreground">Basic Create, Read, Update, and Delete operations are the foundation of database interaction.</p>
            
            <h4>CREATE (INSERT)</h4>
            <CodeBlock lang="sql" code={`INSERT INTO users (username, email) VALUES ('nodesymphony', 'hello@example.com');`} />
            
            <h4>READ (SELECT)</h4>
            <CodeBlock lang="sql" code={`SELECT * FROM users WHERE username = 'nodesymphony';`} />

            <h4>UPDATE</h4>
            <CodeBlock lang="sql" code={`UPDATE users SET email = 'new-email@example.com' WHERE username = 'nodesymphony';`} />

            <h4>DELETE</h4>
            <CodeBlock lang="sql" code={`DELETE FROM users WHERE username = 'nodesymphony';`} />
        </div>
    );
}

function JoinsTab() {
    return (
        <div className="space-y-4 pt-4">
            <h3 className="font-semibold text-lg">JOIN Operations</h3>
            <p className="text-muted-foreground">JOINs are used to combine rows from two or more tables based on a related column between them.</p>

            <h4>INNER JOIN</h4>
            <p className="text-sm text-muted-foreground">Returns records that have matching values in both tables.</p>
            <CodeBlock lang="sql" code={`SELECT orders.order_id, customers.customer_name
FROM orders
INNER JOIN customers ON orders.customer_id = customers.customer_id;`} />

            <h4>LEFT JOIN</h4>
            <p className="text-sm text-muted-foreground">Returns all records from the left table (customers), and the matched records from the right table (orders).</p>
            <CodeBlock lang="sql" code={`SELECT customers.customer_name, orders.order_id
FROM customers
LEFT JOIN orders ON customers.customer_id = orders.customer_id;`} />

            <h4>RIGHT JOIN</h4>
            <p className="text-sm text-muted-foreground">Returns all records from the right table (orders), and the matched records from the left table (customers).</p>
            <CodeBlock lang="sql" code={`SELECT orders.order_id, customers.customer_name
FROM orders
RIGHT JOIN customers ON orders.customer_id = customers.customer_id;`} />
        </div>
    );
}

function IndexingTab() {
    return (
        <div className="space-y-4 pt-4">
            <h3 className="font-semibold text-lg">Indexing</h3>
            <p className="text-muted-foreground">Indexes are special lookup tables that the database search engine can use to speed up data retrieval. Creating an index on a column makes queries that filter or sort by that column much faster.</p>

            <h4>Creating an Index</h4>
            <p className="text-sm text-muted-foreground">Create a standard B-tree index on the `email` column of the `users` table.</p>
            <CodeBlock lang="sql" code={`CREATE INDEX idx_users_email ON users(email);`} />

            <h4>When to Use Indexes</h4>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                <li>Columns frequently used in `WHERE` clauses.</li>
                <li>Columns used in `JOIN` conditions.</li>
                <li>Columns frequently used in `ORDER BY` clauses.</li>
            </ul>
            <p className="text-sm text-muted-foreground">Be cautious, as indexes slow down data modification operations (`INSERT`, `UPDATE`, `DELETE`).</p>
        </div>
    );
}

function OptimizationTab() {
    return (
        <div className="space-y-4 pt-4">
            <h3 className="font-semibold text-lg">Query Optimization</h3>
            <p className="text-muted-foreground">Writing efficient queries is crucial for application performance. The `EXPLAIN` command shows the execution plan for a query.</p>

            <h4>Using EXPLAIN</h4>
            <p className="text-sm text-muted-foreground">Prefix your query with `EXPLAIN` to see how PostgreSQL will execute it. `EXPLAIN ANALYZE` will actually run the query and show real timings.</p>
            <CodeBlock lang="sql" code={`EXPLAIN ANALYZE SELECT * FROM users WHERE id = 123;`} />

            <h4>Example Output Analysis</h4>
            <p className="text-sm text-muted-foreground">A query on an indexed column will show an "Index Scan", which is very fast. A query on a non-indexed column might show a "Seq Scan" (Sequential Scan), which means the database has to read the entire table.</p>
            <CodeBlock lang="text" code={`-> Index Scan using users_pkey on users (cost=0.43..8.45 rows=1 width=96) (actual time=0.015..0.016 rows=1 loops=1)
   Index Cond: (id = 123)`} />
        </div>
    );
}
