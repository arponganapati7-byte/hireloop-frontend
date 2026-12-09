export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-5 py-8 sm:px-8 lg:px-16">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-sm text-[#77718D] sm:flex-row">
        <p>&copy; {new Date().getFullYear()} HireLoop. All rights reserved.</p>

        <p>Connecting people with opportunities.</p>
      </div>
    </footer>
  );
}