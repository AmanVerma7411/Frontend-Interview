import { useState } from "react";
import { useCreateBlog } from "../hooks/use-blogs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { X } from "lucide-react";

const CATEGORY_OPTIONS = [
  "FINANCE",
  "TECH",
  "CAREER",
  "EDUCATION",
  "REGULATIONS",
  "LIFESTYLE",
];

export function CreateBlogForm({ onSuccess }: { onSuccess?: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");

  const createBlog = useCreateBlog();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !content || !coverImage || categories.length === 0) {
      alert("Please fill in all fields and select at least one category");
      return;
    }

    try {
      await createBlog.mutateAsync({
        title,
        description,
        content,
        coverImage,
        category: categories,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setContent("");
      setCoverImage("");
      setCategories([]);
      setNewCategory("");

      onSuccess?.();
      alert("Blog created successfully!");
    } catch (error) {
      alert("Failed to create blog. Please try again.");
    }
  };

  const addCategory = () => {
    if (newCategory && !categories.includes(newCategory.toUpperCase())) {
      setCategories([...categories, newCategory.toUpperCase()]);
      setNewCategory("");
    }
  };

  const removeCategory = (cat: string) => {
    setCategories(categories.filter((c) => c !== cat));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
        <CardDescription>Fill in the details to create a new blog post</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter blog description"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover Image URL *</Label>
            <Input
              id="coverImage"
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content *</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter blog content"
              rows={10}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Categories *</Label>
            <div className="flex gap-2 flex-wrap mb-2">
              {categories.map((cat) => (
                <Badge key={cat} variant="secondary" className="gap-1">
                  {cat}
                  <button
                    type="button"
                    onClick={() => removeCategory(cat)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Add category"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCategory();
                  }
                }}
              />
              <Button type="button" onClick={addCategory} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex gap-2 flex-wrap mt-2">
              {CATEGORY_OPTIONS.filter((opt) => !categories.includes(opt)).map((opt) => (
                <Button
                  key={opt}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setCategories([...categories, opt])}
                >
                  + {opt}
                </Button>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={createBlog.isPending} className="w-full">
            {createBlog.isPending ? "Creating..." : "Create Blog"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
