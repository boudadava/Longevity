import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="font-sans text-gray-800">
      <Header />
      <div className="fog-layer"></div>

      {/* obsah stránky */}
      <main className="pt-28">
        {children}
      </main>
    </div>
  );
}
