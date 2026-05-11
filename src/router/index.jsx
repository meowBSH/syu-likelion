import { Outlet, BrowserRouter, Routes, Route, Link } from "react-router-dom";
import App from "../App";
import About from "../About";
import PostDetail from "../PostDetail";
import NotFoundPage from "../NotFoundPage";
import Parent from "../Lifting";

function Layout() {
  return (
    <div>
      <header>
        <h1>공통 헤더</h1>

        <nav>
          <Link to="/">Home</Link> | <Link to="/about">About</Link>
        </nav>
      </header>

      <main>
        <Outlet /> {/* 자식 라우터가 여기에 렌더링됨 */}
      </main>

      <footer>공통 푸터 끝~</footer>
    </div>
  );
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/about" element={<About />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/lifting" element={<Parent />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
