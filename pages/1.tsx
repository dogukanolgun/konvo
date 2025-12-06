import Head from "next/head";
import LandingPage from "@/components/archive/LP1";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          DFY Outreach Agency - Done-For-You Skool Member Acquisition
        </title>
        <meta
          name="description"
          content="AI-personalized outreach that fills your Skool with qualified members — without you sending a single message."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <LandingPage />
    </>
  );
}
