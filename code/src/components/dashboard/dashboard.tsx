"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Database, Code } from "lucide-react";
import PhpAnalysis from "@/components/dashboard/php-analysis";
import SqlOptimization from "@/components/dashboard/sql-optimization";

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Tabs defaultValue="php-analysis">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="php-analysis">
            <Code className="mr-2 h-4 w-4" />
            PHP Analysis
          </TabsTrigger>
          <TabsTrigger value="sql-optimization">
            <Database className="mr-2 h-4 w-4" />
            SQL Optimization
          </TabsTrigger>
        </TabsList>
        <TabsContent value="php-analysis">
          <PhpAnalysis />
        </TabsContent>
        <TabsContent value="sql-optimization">
          <SqlOptimization />
        </TabsContent>
      </Tabs>
    </div>
  );
}
