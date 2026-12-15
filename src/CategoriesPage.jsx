import Navbar from "./Navbar";
import BrowseCategories from "./BrowseCategories";
import { useTheme } from "./ThemeContext";
import Footer from "./Footer";


function CategoriesPage() {
    const { darkMode, setDarkMode } = useTheme();

    return (
        <div className={darkMode ? "app dark" : "app light"}>
            <Navbar />
            <BrowseCategories />
            <Footer />
        </div>
    );
}

export default CategoriesPage;