"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot, Sparkles, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const initialCode = `<?php
// Inefficient and insecure way to get user data
function getUserData($userId) {
    $result = mysql_query("SELECT * FROM users WHERE user_id = " . $userId);
    if (mysql_num_rows($result) > 0) {
        return mysql_fetch_assoc($result);
    }
    return null;
}
?>`;

const mockAnalysis = {
  refactoredCode: `<?php
// Secure and modern way to get user data
function getUserData(int $userId): ?array {
    $pdo = new PDO('mysql:host=localhost;dbname=your_db', 'user', 'pass');
    $stmt = $pdo->prepare("SELECT * FROM users WHERE user_id = :userId");
    $stmt->execute(['userId' => $userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    return $user ?: null;
}
?>`,
  suggestions: [
    {
      id: "suggestion-1",
      title: "Use PDO for Database Connections",
      type: "Security",
      description: "The original code uses deprecated `mysql_*` functions, which are vulnerable to SQL injection. We've updated it to use PDO with prepared statements, which prevents these vulnerabilities.",
      icon: <ShieldCheck className="text-destructive" />,
    },
    {
      id: "suggestion-2",
      title: "Modernize with Type Hinting",
      type: "Refactor",
      description: "We've added type hints (`int` for the user ID and `?array` for the return type) to improve code clarity, readability, and prevent potential bugs.",
      icon: <Sparkles className="text-blue-500" />,
    },
    {
      id: "suggestion-3",
      title: "Simplified Return Statement",
      type: "Refactor",
      description: "The conditional logic for returning the user or null has been simplified using the null coalescing operator (`?:`), making the code more concise.",
      icon: <Sparkles className="text-blue-500" />,
    },
  ],
};

export default function PhpAnalysis() {
  const [code, setCode] = useState(initialCode);
  const [analysis, setAnalysis] = useState<typeof mockAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter some PHP code to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setAnalysis(mockAnalysis);
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-4">
      <Card>
        <CardHeader>
          <CardTitle>Your PHP Code</CardTitle>
          <CardDescription>Paste your legacy PHP code below for analysis and refactoring.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnalyze}>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter your PHP code here..."
              className="font-mono min-h-[300px] text-sm"
            />
            <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Bot className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze & Refactor
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Analysis & Refactoring</CardTitle>
          <CardDescription>AI-powered suggestions to modernize and secure your code.</CardDescription>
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

          {!isLoading && !analysis && (
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-[300px]">
                <Bot className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Your analysis results will appear here.</p>
            </div>
          )}

          {analysis && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Refactored Code</h3>
                <Textarea
                  value={analysis.refactoredCode}
                  readOnly
                  className="font-mono min-h-[150px] bg-muted/50 text-sm"
                />
              </div>

              <div>
                <h3 className="font-semibold mb-2">Suggestions</h3>
                <Accordion type="single" collapsible className="w-full">
                  {analysis.suggestions.map((suggestion) => (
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
