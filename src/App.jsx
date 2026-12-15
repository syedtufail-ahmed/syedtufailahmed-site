import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/Layout";
import BentoLayout from "./components/bento/BentoLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Writing from "./pages/Writing";
import HumanInTheLoop from "./pages/HumanInTheLoop";
import HumanInTheLoopAIGovernance from "./pages/writing/HumanInTheLoopAIGovernance";
import CulturalAccountabilityAIGovernance from "./pages/writing/CulturalAccountabilityAIGovernance";
import ExecutiveCredentials from "./pages/ExecutiveCredentials";
import Book from "./pages/Book";
import Speaking from "./pages/Speaking";
import WorkWithMe from "./pages/WorkWithMe";
import MediaKit from "./pages/MediaKit";
import Topic from "./pages/Topic";
import NotFound from "./pages/NotFound";
import ArPage from "./pages/ar/ArPage";

import AnalyticsTracker from "./AnalyticsTracker";

export default function App() {
  return (
    <>
      <AnalyticsTracker />
      <Routes>
        {/* New design: Home and Credentials */}
        <Route element={<BentoLayout />}>
          <Route index element={<Home />} />
          <Route path="executive-credentials" element={<ExecutiveCredentials />} />
          <Route path="about" element={<About />} />
          <Route path="speaking" element={<Speaking />} />
          <Route path="work-with-me" element={<WorkWithMe />} />
          <Route path="media-kit" element={<MediaKit />} />
          <Route path="book" element={<Book />} />
          <Route path="writing" element={<Writing />} />
          <Route path="responsible-ai-saudi-arabia" element={<Topic slug="responsible-ai-saudi-arabia" />} />
          <Route path="ai-policy-saudi-arabia" element={<Topic slug="ai-policy-saudi-arabia" />} />
          <Route path="ai-governance-and-ethics" element={<Topic slug="ai-governance-and-ethics" />} />
          <Route path="governance-by-design" element={<Topic slug="governance-by-design" />} />
          <Route path="cognitive-friction-ai-oversight" element={<Topic slug="cognitive-friction-ai-oversight" />} />
          <Route path="human-in-the-loop-ai" element={<Topic slug="human-in-the-loop-ai" />} />
          <Route path="writing/human-in-the-loop-ai-governance" element={<HumanInTheLoopAIGovernance />} />
          <Route path="writing/cultural-accountability-ai-governance" element={<CulturalAccountabilityAIGovernance />} />
          {/* Arabic version of the core pages */}
          <Route path="ar" element={<ArPage path="/ar" />} />
          <Route path="ar/about" element={<ArPage path="/ar/about" />} />
          <Route path="ar/speaking" element={<ArPage path="/ar/speaking" />} />
          <Route path="ar/work-with-me" element={<ArPage path="/ar/work-with-me" />} />
          <Route path="ar/media-kit" element={<ArPage path="/ar/media-kit" />} />
          <Route path="ar/book" element={<ArPage path="/ar/book" />} />
          <Route path="ar/credentials" element={<ArPage path="/ar/credentials" />} />
          <Route path="ar/governance-by-design" element={<ArPage path="/ar/governance-by-design" />} />
          <Route path="ar/cognitive-friction-ai-oversight" element={<ArPage path="/ar/cognitive-friction-ai-oversight" />} />
          <Route path="ar/human-in-the-loop-ai" element={<ArPage path="/ar/human-in-the-loop-ai" />} />
          <Route path="ar/responsible-ai-saudi-arabia" element={<ArPage path="/ar/responsible-ai-saudi-arabia" />} />
          <Route path="ar/ai-policy-saudi-arabia" element={<ArPage path="/ar/ai-policy-saudi-arabia" />} />
          <Route path="ar/ai-governance-and-ethics" element={<ArPage path="/ar/ai-governance-and-ethics" />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Legacy page, still on the previous layout (redirected by vercel.json) */}
        <Route element={<Layout />}>
          <Route path="writing/human-in-the-loop" element={<HumanInTheLoop />} />
        </Route>
      </Routes>
      <Analytics
        beforeSend={(event) => {
          // Skip devices flagged with /?internal=1 so own visits do not count.
          try {
            if (localStorage.getItem("internal_traffic") === "1") return null;
          } catch (e) {}
          return event;
        }}
      />
    </>
  );
}
