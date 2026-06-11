import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero/Hero";
import SocialProof from "@/components/SocialProof";
import AppMockups from "@/components/AppMockups";
import IndependenceSection from "@/components/IndependenceSection";
import PaymentsSection from "@/components/PaymentsSection";
import JobsBanner from "@/components/JobsBanner";
import MockTestimonials from "@/components/MockTestimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

type WebsiteContent = {
  id: number;
};

const Index = () => {
  const [data, setData] = useState<WebsiteContent | null>(null);

  useEffect(() => {
    async function getData() {
      const { data: apiData } = await supabase
        .from("website_content")
        .select("*")
        .limit(1)
        .single();

      if (apiData) {
        setData(apiData);
      }
    }

    getData();
  }, []);

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <Hero data={data} />
      <SocialProof />
      <AppMockups data={data} />
      <IndependenceSection />
      <PaymentsSection />
      <JobsBanner />
      <MockTestimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
