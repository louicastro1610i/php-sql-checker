"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot, Sparkles, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const initialQuery = `SELECT * FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE country = 'USA');`;

const mockOptimization = {
  optimizedQuery: `SELECT o.*
FROM orders o
JOIN customers c ON o.customer_id = c.id
WHERE c.country = 'USA';`,
  suggestions: [
    {
      id: "suggestion-1",
      title: "Replace Subquery with JOIN",
      type: "Performance",
      description: "The original query uses a `WHERE IN` clause with a subquery, which can be inefficient on large datasets. We've replaced it with a `JOIN` operation. JOINs are generally faster as the database can use indexes on both tables to optimize the query plan.",
      icon: <Sparkles className="text-blue-500" />,
    },
    {
      id: "suggestion-2",
      title: "Ensure Foreign Key Indexes",
      type: "Performance",
      description: "For this `JOIN` to be highly performant, ensure that an index exists on the `customer_id` column in the `orders` table. This allows for rapid lookups when joining with the `customers` table.",
      icon: <Sparkles className="text-blue-500" />,
    },
     {
      id: "suggestion-3",
      title: "Consider Parameterized Queries",
      type: "Security",
      description: "While the provided query uses a static value ('USA'), if 'USA' were a user-provided input, it would be critical to use parameterized queries to prevent SQL injection vulnerabilities.",
      icon: <ShieldCheck className="text-destructive" />,
    },
  ],
};

export default function SqlOptimization() {
  const [query, setQuery] = useState(initialQuery);
  const [optimization, setOptimization] = useState<typeof mockOptimization | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter an SQL query to optimize.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    setOptimization(null);

    // Simulate AI optimization
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setOptimization(mockOptimization);
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-4">
      <Card>
        <CardHeader>
          <CardTitle>Your SQL Query</CardTitle>
          <CardDescription>Paste your SQL query below for performance analysis and optimization.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleOptimize}>
            <Textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your SQL query here..."
              className="font-mono min-h-[300px] text-sm"
            />
            <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Bot className="mr-2 h-4 w-4 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze & Optimize
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Optimization & Analysis</CardTitle>
          <CardDescription>AI-powered suggestions to improve query performance and security.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-[150px] w-full" />
              <Skeleton className="h-8 w-1/2 mt-4" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          )}

          {!isLoading && !optimization && (
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-[300px]">
                <Bot className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Your optimization results will appear here.</p>
            </div>
          )}

          {optimization && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Optimized Query</h3>
                <Textarea
                  value={optimization.optimizedQuery}
                  readOnly
                  className="font-mono min-h-[150px] bg-muted/50 text-sm"
                />
              </div>

              <div>
                <h3 className="font-semibold mb-2">Suggestions</h3>
                <Accordion type="single" collapsible className="w-full">
                  {optimization.suggestions.map((suggestion) => (
                    <AccordionItem value={suggestion.id} key={suggestion.id}>
                       <AccordionTrigger>
                        <div className="flex items-center gap-3">
                           {suggestion.icon}
                          <span className="font-medium">{suggestion.title}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        {suggestion.description}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
