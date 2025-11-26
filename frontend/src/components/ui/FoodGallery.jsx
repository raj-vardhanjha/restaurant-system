import { motion } from "framer-motion";

export default function FoodGallery() {
  const foodImages = [
    {
      src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
      alt: "Delicious appetizer",
      category: "Appetizers",
    },
    {
      src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
      alt: "Main course",
      category: "Mains",
    },
    {
      src: "https://images.unsplash.com/photo-1663134749888-dae71eebf2fb?w=300&h=300&fit=crop",
      alt: "Sweet dessert",
      category: "Desserts",
    },
    {
      src: "https://images.unsplash.com/photo-1516397281552-7b150f3f6ebb?w=300&h=300&fit=crop",
      alt: "Refreshing beverage",
      category: "Beverages",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {foodImages.map((image, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ scale: 1.05, y: -4 }}
          className="relative h-32 rounded-lg overflow-hidden group cursor-pointer"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover group-hover:brightness-110 transition-all"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300?text=" + encodeURIComponent(image.category);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
            <span className="text-xs font-semibold text-white p-2">{image.category}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
