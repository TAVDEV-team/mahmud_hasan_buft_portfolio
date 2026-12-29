import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Leadership from "../../components/Leadership";
import Navbar from "../../components/Navbar";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Awards, campus roles and leadership activities of Md Mahmud Hasan Bhuiyan.",
  alternates: {
    canonical: "/leadership",
  },
  openGraph: {
    title: "Leadership | Md Mahmud Hasan Bhuiyan",
    description:
      "Awards, campus roles and leadership activities of Md Mahmud Hasan Bhuiyan.",
    url: "/leadership",
  },
};

export default function LeadershipPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Leadership featuredOnly={false} />
      </main>
      <Footer />
    </>
  );
}
