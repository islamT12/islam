export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} Hotel Management System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
