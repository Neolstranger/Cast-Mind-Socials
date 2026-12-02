import Navbar from "./Navbar";
import BrowseCategories from "./BrowseCategories";
import { useTheme } from "./ThemeContext";

function CategoriesPage() {
    const { darkMode, setDarkMode } = useTheme();

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />
            <BrowseCategories />
        </div>
    );
}

export default CategoriesPage;