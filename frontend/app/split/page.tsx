import Navbar from "@/components/Navbar";
import SplitCard from "@/components/SplitCard";

export default function SplitPage() {
  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 gap-12">
        {/* Hero */}
        <div className="flex flex-col items-center text-center gap-4 animate-fade-up">
          <span style={{
            fontSize: 11, fontWeight: 500, letterSpacing: "1.5px",
            textTransform: "uppercase", color: "var(--purple-light)",
          }}>
            PDF Splitting, precise
          </span>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 50px)", fontWeight: 300,
            letterSpacing: "-1.5px", lineHeight: 1.1, color: "var(--text)",
          }}>
            Split PDFs
            <br />
            <strong style={{ fontWeight: 600 }}>your way.</strong>
          </h1>
          <p style={{
            fontSize: 15, color: "var(--text-muted)",
            maxWidth: 340, lineHeight: 1.65, fontWeight: 400,
          }}>
            Extract every page individually or define custom ranges. Downloads as a ZIP.
          </p>
        </div>

        {/* Main card */}
        <div className="animate-fade-up-delay w-full" style={{ maxWidth: 560 }}>
          <SplitCard />
        </div>

        <p className="animate-fade-up-delay-2" style={{
          fontSize: 12, color: "var(--text-muted)", letterSpacing: "0.1px",
        }}>
          Files are processed locally on your server and never stored.
        </p>
      </main>
    </div>
  );
}
