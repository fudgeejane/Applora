import { Link } from "react-router-dom";
import { useStyle } from "../ui/Style";

function Breadcrumbs({ label }) {
  const style = useStyle();

  return (
    <nav aria-label="Breadcrumb" className={`mb-6 text-sm ${style.secondaryText}`}>
      <ol className="flex items-center justify-center gap-2">
        <li>
          <Link to="/" className="transition hover:text-blue-600">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{label}</li>
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
