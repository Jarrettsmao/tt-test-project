import BlogCard from "./components/BlogCard";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <BlogCard
        tags={["Mental Health", "Edtech"]}
        image="/images/blogcardimage.png"
        title="Risk Detection with AI in Schools"
        date="July 12, 2025"
        description="In an age of AI, what are schools doing to leverage it in preventing school violence and improving student’s mental health?"
        author="Dawson Bauer"
      />
    </div>
  );
}

export default App;
