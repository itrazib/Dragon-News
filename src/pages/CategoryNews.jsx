import React, { useContext, useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/NewsCard";
import { AuthContext } from "../provider/AuthProvider";

import { BallTriangle, Bars } from "react-loader-spinner";

const CategoryNews = () => {
  const { id } = useParams(); //string
  const data = useLoaderData();
  const {loading,setLoading} = useContext(AuthContext)

  const [categoryNews, setCategoryNews] = useState([]);

  useEffect(() => {
     setLoading(false);
    if (id == "0") {
      setCategoryNews(data);
     
    } else if (id == "1") {
      const filteredNews = data.filter(
        (news) => news.others.is_today_pick == true
      );

      setCategoryNews(filteredNews);
    } else {
      const filteredNews = data.filter((news) => news.category_id == id);
      setCategoryNews(filteredNews);
    }
  }, [id, data]);

  // console.log(id, data);
  if(loading){
    return <p className="">render(<Bars
height="80"
width="80"
color="#4fa94d"
ariaLabel="bars-loading"
wrapperStyle={{}}
wrapperClass=""
visible={true}
/>)
</p>
  }

  return (
    <div>
      <h2 className="font-bold mb-5">
        Total <span className="text-secondary">{categoryNews.length}</span> news
        Found
      </h2>

      <div className="grid grid-cols-1 gap-5">
        {categoryNews.map((news) => (
          <NewsCard key={news.id} news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;
