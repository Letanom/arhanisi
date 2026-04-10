export default function Footer() {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} Arhan Isı & Sistemleri. Tüm hakları saklıdır.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Created by <a href="https://keweble.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">keweble</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
