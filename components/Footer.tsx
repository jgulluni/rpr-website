export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-sans text-xs text-muted/30">
          RPR
        </span>
        <p className="font-sans text-xs text-muted/40 text-center">
          Emisora fantasma de Buenos Aires
        </p>
        <p className="font-sans text-xs text-muted/30">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
