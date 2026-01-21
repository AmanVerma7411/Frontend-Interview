import { useState } from "react";
import { BlogList } from "./components/BlogList";
import { BlogDetail } from "./components/BlogDetail";
import { CreateBlogForm } from "./components/CreateBlogForm";
import { Blog } from "./types/blog";
import { Button } from "./components/ui/button";
import { Plus, List, FileText } from "lucide-react";

type View = "list" | "create";

function App() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [view, setView] = useState<View>("list");

  const handleBlogSelect = (blog: Blog) => {
    setSelectedBlog(blog);
    setView("list");
  };

  const handleCreateSuccess = () => {
    setView("list");
    setSelectedBlog(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">CA Monk Blog</h1>
            <div className="flex gap-2">
              <Button
                variant={view === "list" ? "default" : "outline"}
                onClick={() => {
                  setView("list");
                  if (view === "create") setSelectedBlog(null);
                }}
              >
                <List className="h-4 w-4 mr-2" />
                Blogs
              </Button>
              <Button
                variant={view === "create" ? "default" : "outline"}
                onClick={() => {
                  setView("create");
                  setSelectedBlog(null);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Blog
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {view === "list" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5" />
                <h2 className="text-xl font-semibold">Blog Posts</h2>
              </div>
              <div className="max-h-[calc(100vh-12rem)] overflow-y-auto pr-2">
                <BlogList
                  onBlogSelect={handleBlogSelect}
                  selectedBlogId={selectedBlog?.id || null}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Blog Details</h2>
              <div className="max-h-[calc(100vh-12rem)] overflow-y-auto">
                <BlogDetail blogId={selectedBlog?.id || null} />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <CreateBlogForm onSuccess={handleCreateSuccess} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
