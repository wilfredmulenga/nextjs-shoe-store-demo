import Navbar from "@/components/Navbar/Navbar";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <Navbar />
      <div className="p-16 ">{children}</div>
    </main>
  );
}
