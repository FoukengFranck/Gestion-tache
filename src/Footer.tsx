import React from "react";

/**
 * Composant de pied de page pour l'application ToDo.
 * Affiche l'année actuelle et l'attribution FKBF.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Utilisation des classes Tailwind/DaisyUI pour un pied de page moderne
    <footer className="footer footer-center p-4 bg-base-200 text-base-content mt-10 rounded-t-lg shadow-lg">
      <aside>
        <p className="font-sans text-sm text-gray-500">
          Développé par{" "}
          <span className="font-extrabold text-primary tracking-wider">
            FKBF
          </span>{" "}
          &copy; {currentYear}. Tous droits réservés.
        </p>
        {/* Vous pouvez ajouter des icônes ou des liens ici si nécessaire */}
      </aside>
    </footer>
  );
}

export default Footer;
