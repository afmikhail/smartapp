"use client";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SimpleRule from "./components/SimpleRule";
import Quiz from "./components/Quiz";
import DecisionTree from "./components/DecisionTree";
import UseCases from "./components/UseCases";
import ComparisonTable from "./components/ComparisonTable";
import RealExample from "./components/RealExample";
import FinalCTA from "./components/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SimpleRule />
        <Quiz />
        <DecisionTree />
        <UseCases />
        <ComparisonTable />
        <RealExample />
        <FinalCTA />
      </main>
    </>
  );
}
