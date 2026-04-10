import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Welton Craig Washington, Jr., MD",
  description: "Book a speaking engagement or get in touch with Dr. Welton Craig Washington, Jr.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <Contact />
      </main>
      <footer className="border-t border-white/5 py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} Welton Craig Washington, Jr., MD. All
        rights reserved.
      </footer>
    </>
  );
}
