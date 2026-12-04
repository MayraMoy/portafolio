import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Project/Projects";
import ProjectDetailPage from "./pages/Project/ProjectDetailPage";
import { projectsData } from "./pages/Project/data/projectsData";
import { getProjectSlug } from "./pages/Project/utils/projectSlug";
import Contact from "./pages/Contact/Contact";
import Footer from "./components/Footer/Footer";

const getProjectFromHash = (hash) => {
  if (!hash.startsWith("#proyecto/")) return null;
  const slug = hash.slice("#proyecto/".length);
  return projectsData.find((p) => getProjectSlug(p.title) === slug) || null;
};

function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      setHash(nextHash);

      if (!nextHash.startsWith("#proyecto/") && nextHash.startsWith("#")) {
        const targetId = nextHash.slice(1);
        requestAnimationFrame(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const selectedProject = getProjectFromHash(hash);

  const handleBackToProjects = () => {
    window.location.hash = "proyectos";
  };

  const handleSelectProject = (slug) => {
    window.location.hash = `proyecto/${slug}`;
  };

  if (selectedProject) {
    return (
      <ProjectDetailPage
        key={selectedProject.title}
        project={selectedProject}
        onBack={handleBackToProjects}
        onSelectProject={handleSelectProject}
      />
    );
  }

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
