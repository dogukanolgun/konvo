import Head from "next/head";
import LandingPage from "@/components/LandingPage";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          Konvo — Get 10–30 Qualified Sales Calls Per Month From Skool
          Communities
        </title>
        <meta
          name="description"
          content="We start conversations with high-intent buyers inside Skool and book calls directly on your calendar — so you can focus on closing."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <LandingPage />
    </>
  );
}
