import { Metadata } from "next";
import Process from "@/components/Process";
import ServiceList from "@/components/ServiceList";

export const metadata: Metadata = {
  title: "Services | CodeVoss",
  description:
    "Web applications, websites and online stores, APIs and integrations, and AWS infrastructure from CodeVoss.",
};

const ServicesPage = () => (
  <>
    <section className="wrap pt-12 lg:pt-20">
      <h1 className="max-w-4xl">One studio for the whole build</h1>
      <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Hire us for one piece or all of it. The people who design your software
        also build it, host it and answer when something breaks.
      </p>
      <ServiceList />
    </section>
    <Process />
  </>
);

export default ServicesPage;
