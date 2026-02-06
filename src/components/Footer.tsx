import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6">
        <SocialLinks />
        <p className="text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Nyle. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
