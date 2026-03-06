export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Vinay Maurya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
