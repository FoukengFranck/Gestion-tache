function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer footer-center p-4 bg-base-200 text-base-content mt-10 rounded-t-lg shadow-lg">
      <aside>
        <p className="font-sans text-sm text-gray-500">
          Développé par{" "}
          <span className="font-extrabold text-primary tracking-wider">
            FKBF
          </span>{" "}
          &copy; {currentYear}. Tous droits réservés.
        </p>
      </aside>
    </footer>
  );
}

export default Footer;
