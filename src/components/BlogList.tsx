import { useBlogs } from "../hooks/use-blogs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import { Blog } from "../types/blog";
import { format } from "date-fns";

interface BlogListProps {
  onBlogSelect: (blog: Blog) => void;
  selectedBlogId: string | null;
}

export function BlogList({ onBlogSelect, selectedBlogId }: BlogListProps) {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2 mt-2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-destructive font-semibold mb-2">Failed to load blogs.</p>
          <p className="text-sm text-muted-foreground">
            Please make sure the JSON server is running on port 3001.
            <br />
            Run: <code className="bg-muted px-1 py-0.5 rounded">npm run server</code>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {blogs?.map((blog) => (
        <Card
          key={blog.id}
          className={`cursor-pointer transition-all hover:shadow-lg ${
            selectedBlogId === blog.id ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => onBlogSelect(blog)}
        >
          <CardHeader>
            <div className="flex flex-wrap gap-2 mb-2">
              {blog.category.map((cat) => (
                <Badge key={cat} variant="secondary">
                  {cat}
                </Badge>
              ))}
            </div>
            <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
            <CardDescription>
              {format(new Date(blog.date), "MMM dd, yyyy")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {blog.description}
            </p>
          </CardContent>
        </Card>
      ))}
      {blogs?.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-center">
              No blogs found. Create your first blog!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
