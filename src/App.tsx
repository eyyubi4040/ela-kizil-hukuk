import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { ArticleDetailPage } from "./pages/ArticleDetailPage";
import { ArticlesPage } from "./pages/ArticlesPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { KvkkPage } from "./pages/KvkkPage";
import { PracticeAreaDetailPage } from "./pages/PracticeAreaDetailPage";
import { PracticeAreasPage } from "./pages/PracticeAreasPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/kurumsal" element={<AboutPage />} />
          <Route path="/uzmanlik-alanlari" element={<PracticeAreasPage />} />
          <Route path="/uzmanlik-alanlari/:slug" element={<PracticeAreaDetailPage />} />
          <Route path="/makaleler" element={<ArticlesPage />} />
          <Route path="/makaleler/:slug" element={<ArticleDetailPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/kvkk" element={<KvkkPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
