export default function Footer() {
  return (
    <footer className="w-full bg-brand-beige py-8 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-brand-grayText">
        <p>© 2025 Midas Touch Operations. All rights reserved.</p>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-brand-goldHover transition-colors">Terms of Service</a>
          <span className="text-gray-300">|</span>
          <a href="#" className="hover:text-brand-goldHover transition-colors">Privacy Policy</a>
          <span className="text-gray-300">|</span>
          <a href="#" className="hover:text-brand-goldHover transition-colors">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
