function BlogCard({ tags, image, title, date, description, author }) {
  return (
    <div className="blog-card bg-dark-gradient">
      {/* Tags */}
        <div className="tag-container gap-2 pb-1.5">
        {tags.map((tag, index) => (
            <div className="border-mint-white opacity-70">
                <div className="bg-dark-gradient rounded-lg">
                    <span 
                        key={index} 
                        className="tag"
                    >
                    {tag}
                    </span>
                </div>
            </div>
        ))}
        </div>
        
            {/* Image */}
            <div className="w-full px-4 py-2">
                <img src={image} alt={title} className="w-full object-cover" />
            </div>

            {/* Text */}
            <div className="px-12">
                <h4 className="title text-xl">{title}</h4>
                <p className="text-mint text-xs mt-1 py-4">{date}</p>
                <p className="mt-3 text-gray-300 text-sm">{description}</p>
            </div>

        {/* Read More */}
        <button className="mt-3 px-2 mt-2 btn-gray">
            <span className="text-white/50 text-sm">{author}</span>
            <span className="pl-6 py-2 text-xs">
            Read more 
            </span>
            <span className="pl-1 text-2xl">+</span>
        </button>
    </div>
  );
}

export default BlogCard;