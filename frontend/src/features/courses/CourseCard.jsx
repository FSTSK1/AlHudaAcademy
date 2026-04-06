import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { imgUrl } from "../../utils/imgUrl";
import {
  FaHeart, FaStar, FaStarHalfAlt, FaRegStar,
  FaBookOpen, FaUserGraduate, FaPlayCircle,
} from "react-icons/fa";
import { MdAccessTime, MdBookmarkBorder, MdBookmark } from "react-icons/md";

const CourseCard = ({ course, view = "grid" }) => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    _id, title, createdBy, image, price, duration,
    rating = 4.5, studentsCount = 0, lessonsCount = 0,
    isEnrolled = false, discount = 0, category = "Course",
  } = course;

  const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;

  // Render 5 star icons based on rating value
  const renderStars = () =>
    Array.from({ length: 5 }, (_, i) => {
      const full = Math.floor(rating);
      if (i < full) return <FaStar key={i} className="text-yellow-400 text-xs" />;
      if (i === full && rating % 1 !== 0) return <FaStarHalfAlt key={i} className="text-yellow-400 text-xs" />;
      return <FaRegStar key={i} className="text-yellow-400 text-xs" />;
    });

  // Redirect to auth if not logged in, otherwise go to course page
  const handleEnrollClick = (e) => {
    e.preventDefault();
    if (!user) return navigate("/auth");
    navigate(isEnrolled ? `/course/${_id}/learn` : `/course/${_id}`);
  };

  return (
    <div className="relative group">
      {/* Wishlist button */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow"
      >
        <FaHeart className={liked ? "text-red-500" : "text-gray-400"} />
      </button>

      {/* Bookmark button — visible on hover */}
      <button
        onClick={() => setSaved(!saved)}
        className="absolute top-3 left-3 z-10 bg-white p-2 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {saved ? <MdBookmark className="text-emerald-600" /> : <MdBookmarkBorder />}
      </button>

      <Link to={`/course/${_id}`}>
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full">

          {/* Course thumbnail */}
          <div className="relative h-44 overflow-hidden">
            <img
              src={imgUrl(image)}
              onError={(e) => { e.target.src = "https://placehold.co/400x200?text=Course"; }}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <FaPlayCircle className="text-white text-3xl" />
            </div>
            {isEnrolled && (
              <span className="absolute bottom-2 left-2 bg-emerald-600 text-white text-xs px-2 py-1 rounded">
                Enrolled
              </span>
            )}
          </div>

          {/* Card body */}
          <div className="p-4 flex flex-col flex-1">
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded w-fit mb-2">
              {category}
            </span>

            <h2 className="font-semibold text-gray-900 line-clamp-2 mb-2 hover:text-emerald-600 transition-colors">
              {title}
            </h2>

            <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
              <FaUserGraduate /> {createdBy}
            </p>

            <div className="flex items-center gap-2 mb-2">
              <div className="flex">{renderStars()}</div>
              <span className="text-xs">{rating}</span>
              <span className="text-xs text-gray-400">({studentsCount})</span>
            </div>

            <div className="flex justify-between text-xs text-gray-500 mb-3 border-b pb-2">
              <span className="flex items-center gap-1"><FaBookOpen /> {lessonsCount} lessons</span>
              <span className="flex items-center gap-1"><MdAccessTime /> {duration}h</span>
            </div>

            {/* Price + enroll button */}
            <div className="flex justify-between items-center mt-auto">
              <div>
                {discount > 0 ? (
                  <>
                    <span className="font-bold text-emerald-600">₹{finalPrice}</span>
                    <span className="text-xs line-through text-gray-400 ml-1">₹{price}</span>
                  </>
                ) : (
                  <span className="font-bold text-emerald-600">₹{price}</span>
                )}
              </div>
              <button
                onClick={handleEnrollClick}
                className="bg-emerald-600 text-white px-3 py-1 rounded text-xs hover:bg-emerald-700 transition-colors"
              >
                {isEnrolled ? "Start" : "Enroll"}
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
