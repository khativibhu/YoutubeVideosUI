import {useEffect, useState} from "react";


function App() {
  const [videos, setVideos] = useState([]);   //defined a variable named users, of type Array(Object) having default value []

  
  useEffect(()=>{
    
    async function loadData()   //make a function 
    {
    const url = 'https://api.freeapi.app/api/v1/public/youtube/videos?page=1&limit=10&query=javascript&sortBy=keep%2520one%253A%2520mostLiked%2520%257C%2520mostViewed%2520%257C%2520latest%2520%257C%2520oldest';
    const options = {method: 'GET', headers: {accept: 'application/json'}};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  console.log(data);

  setVideos(data.data.data);
} catch (error) {
  console.error(error);
}

    }

    loadData();  //call that function immediately

  }, []);


  return (
    <>
      <div>
        <section> 

        {
          videos.map((video)=>{    //added key to avoid warning
            return (<article key= {video.items.id} class = "card">    
              <img src= {video.items.snippet.thumbnails.standard.url} width={video.items.snippet.thumbnails.standard.width} height={video.items.snippet.thumbnails.standard.height}/>
            </article> );
          })
        }

        </section>
      </div>
    </>
  )
}

export default App;
