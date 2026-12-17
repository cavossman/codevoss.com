import ServicePage from "@/components/ServicePage";
import { getService } from "@/lib/services";
import { Metadata } from "next";

const service = getService("infrastructure");

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
};

const Page = () => <ServicePage service={service} />;

export default Page;
