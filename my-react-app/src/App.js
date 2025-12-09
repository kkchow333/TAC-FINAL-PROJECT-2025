import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PostcardProvider } from './PostcardContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CreatePage } from './pages/CreatePage';
import { PreviewPage } from './pages/PreviewPage';
import { LibraryPage } from './pages/LibraryPage';
import { PostcardPage } from './pages/PostcardPage';
import { UserPage } from './pages/UserPage';
import './App.css';

function App() {
  return (
    // **Client-side routing with React Router**
    <BrowserRouter>
      <PostcardProvider>
        <Routes>
           {/* **Nested routes for your application's skeleton** */}
          <Route element={<Layout />}>
             {/* **At least 4 routes** */}
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/preview" element={<PreviewPage />} />
            <Route path="/postcards" element={<LibraryPage />} />
             {/* **2 of the routes having URL parameters (dynamic segments)** */}
            <Route path="/postcards/:id" element={<PostcardPage />} />
            <Route path="/users/:userId" element={<UserPage />} />
          </Route>
        </Routes>
      </PostcardProvider>
    </BrowserRouter>
  );
}

export default App;
